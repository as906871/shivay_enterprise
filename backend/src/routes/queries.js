const express = require('express');
const rateLimit = require('express-rate-limit');
const { pool } = require('../db');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();
const STATUSES = ['new', 'contacted', 'closed'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const submitLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  message: { error: 'Too many enquiries from this device. Please call us instead.' },
});

// Public: submit the enquiry form
router.post('/', submitLimiter, async (req, res) => {
  const clean = (v, max) => String(v || '').trim().slice(0, max);
  const q = {
    name: clean(req.body.name, 120),
    email: clean(req.body.email, 255),
    phone: clean(req.body.phone, 30),
    service: clean(req.body.service, 120),
    budget: clean(req.body.budget, 60),
    message: clean(req.body.message, 4000),
  };
  // Honeypot field: real visitors never fill it
  if (req.body.website) return res.status(201).json({ ok: true });

  if (q.name.length < 2) return res.status(400).json({ error: 'Please enter your name' });
  if (!EMAIL_RE.test(q.email)) return res.status(400).json({ error: 'Please enter a valid email' });
  if (q.phone && !/^[+\d][\d\s-]{6,}$/.test(q.phone)) return res.status(400).json({ error: 'Please enter a valid phone number' });
  if (q.message.length < 10) return res.status(400).json({ error: 'Tell us a little more about your project (10+ characters)' });

  await pool.query(
    'INSERT INTO queries (name, email, phone, service, budget, message) VALUES ($1,$2,$3,$4,$5,$6)',
    [q.name, q.email, q.phone || null, q.service || null, q.budget || null, q.message]
  );
  res.status(201).json({ ok: true });
});

router.get('/', requireAdmin, async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM queries ORDER BY created_at DESC');
  res.json(rows);
});

router.patch('/:id', requireAdmin, async (req, res) => {
  const { status } = req.body;
  if (!STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status' });
  const { rows } = await pool.query('UPDATE queries SET status = $1 WHERE id = $2 RETURNING *', [status, req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: 'Query not found' });
  res.json(rows[0]);
});

router.delete('/:id', requireAdmin, async (req, res) => {
  const { rowCount } = await pool.query('DELETE FROM queries WHERE id = $1', [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: 'Query not found' });
  res.json({ ok: true });
});

module.exports = router;
