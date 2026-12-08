const multer = require('multer');
const { pool } = require('../db');

const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

// Files are kept in memory, then saved to PostgreSQL (see saveImage).
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (ALLOWED.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Only JPG, PNG, WEBP or GIF images are allowed'));
  },
});

const PREFIX = '/uploads/img-';

/** Stores an uploaded file and returns its public URL. */
async function saveImage(file) {
  const { rows } = await pool.query('INSERT INTO images (mime, data) VALUES ($1, $2) RETURNING id', [file.mimetype, file.buffer]);
  return `${PREFIX}${rows[0].id}`;
}

/** Deletes an image we stored; external links are ignored. */
async function deleteImage(url) {
  if (!url || !url.startsWith(PREFIX)) return;
  const id = Number.parseInt(url.slice(PREFIX.length), 10);
  if (id) await pool.query('DELETE FROM images WHERE id = $1', [id]);
}

/** Express handler for GET /uploads/img-:id */
async function serveImage(req, res) {
  const id = Number.parseInt(req.params.id, 10);
  if (!id) return res.status(404).end();
  const { rows } = await pool.query('SELECT mime, data FROM images WHERE id = $1', [id]);
  if (!rows[0]) return res.status(404).end();
  res.set('Content-Type', rows[0].mime);
  res.set('Cache-Control', 'public, max-age=31536000, immutable'); // ids are never reused
  res.send(rows[0].data);
}

module.exports = { upload, saveImage, deleteImage, serveImage };
