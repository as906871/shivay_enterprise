const express = require('express');
const { pool, SECTIONS } = require('../db');
const { requireAdmin } = require('../middleware/auth');
const { upload, saveImage, deleteImage } = require('../middleware/upload');

const router = express.Router();

function readFields(body) {
  return {
    section: String(body.section || '').trim(),
    title: String(body.title || '').trim(),
    subtitle: String(body.subtitle || '').trim() || null,
    description: String(body.description || '').trim(),
    sort_order: Number.parseInt(body.sort_order, 10) || 0,
  };
}

function validate(f) {
  if (!SECTIONS.includes(f.section)) return `Section must be one of: ${SECTIONS.join(', ')}`;
  if (!f.title || f.title.length > 200) return 'Title is required (max 200 characters)';
  if (!f.description) return 'Description is required';
  if (f.subtitle && f.subtitle.length > 200) return 'Subtitle is too long (max 200 characters)';
  return null;
}

// Public: list entries, optionally filtered by section
router.get('/', async (req, res) => {
  const { section } = req.query;
  if (section && !SECTIONS.includes(section)) return res.status(400).json({ error: 'Unknown section' });
  const { rows } = section
    ? await pool.query('SELECT * FROM entries WHERE section = $1 ORDER BY sort_order ASC, created_at DESC', [section])
    : await pool.query('SELECT * FROM entries ORDER BY section, sort_order ASC, created_at DESC');
  res.json(rows);
});

router.get('/sections', (req, res) => res.json(SECTIONS));

router.post('/', requireAdmin, upload.single('image'), async (req, res) => {
  const f = readFields(req.body);
  const error = validate(f);
  if (error) return res.status(400).json({ error });
  const imageUrl = req.file ? await saveImage(req.file) : String(req.body.image_url || '').trim() || null;
  const { rows } = await pool.query(
    `INSERT INTO entries (section, title, subtitle, description, image_url, sort_order)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [f.section, f.title, f.subtitle, f.description, imageUrl, f.sort_order]
  );
  res.status(201).json(rows[0]);
});

router.put('/:id', requireAdmin, upload.single('image'), async (req, res) => {
  const { rows: existing } = await pool.query('SELECT * FROM entries WHERE id = $1', [req.params.id]);
  if (!existing[0]) return res.status(404).json({ error: 'Entry not found' });

  const f = readFields(req.body);
  const error = validate(f);
  if (error) return res.status(400).json({ error });

  let imageUrl = existing[0].image_url;
  if (req.file) imageUrl = await saveImage(req.file);
  else if (req.body.remove_image === 'true') imageUrl = null;
  else if (req.body.image_url !== undefined && req.body.image_url !== '') imageUrl = String(req.body.image_url).trim();

  if (imageUrl !== existing[0].image_url) await deleteImage(existing[0].image_url);

  const { rows } = await pool.query(
    `UPDATE entries SET section=$1, title=$2, subtitle=$3, description=$4, image_url=$5, sort_order=$6, updated_at=NOW()
     WHERE id=$7 RETURNING *`,
    [f.section, f.title, f.subtitle, f.description, imageUrl, f.sort_order, req.params.id]
  );
  res.json(rows[0]);
});

router.delete('/:id', requireAdmin, async (req, res) => {
  const { rows } = await pool.query('DELETE FROM entries WHERE id = $1 RETURNING image_url', [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: 'Entry not found' });
  await deleteImage(rows[0].image_url);
  res.json({ ok: true });
});

module.exports = router;
