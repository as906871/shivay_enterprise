require('dotenv').config({ quiet: true, path: require('path').join(__dirname, '..', '.env') });

const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { initDb, pool } = require('./db');
const { serveImage } = require('./middleware/upload');

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is missing. Copy .env.example to .env and fill it in.');
  process.exit(1);
}

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.set('trust proxy', 1);
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' }, contentSecurityPolicy: false }));
app.use(cors({ origin: (process.env.CLIENT_URL || 'http://localhost:3000').split(',') }));
app.use(express.json({ limit: '100kb' }));

app.get('/uploads/img-:id', serveImage);
app.use('/uploads', (req, res) => res.status(404).end()); // missing images must not fall through to the SPA

app.get('/api/health', async (req, res) => {
  await pool.query('SELECT 1');
  res.json({ ok: true });
});
app.use('/api/auth', require('./routes/auth'));
app.use('/api/entries', require('./routes/entries'));
app.use('/api/queries', require('./routes/queries'));
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

// In production, serve the built React app from the same server
const clientBuild = path.join(__dirname, '..', '..', 'frontend', 'shivay_construction', 'build');
if (fs.existsSync(clientBuild)) {
  app.use(express.static(clientBuild));
  app.get('/{*splat}', (req, res) => res.sendFile(path.join(clientBuild, 'index.html')));
}

// Errors (Express 5 forwards rejected promises here too)
app.use((err, req, res, next) => {
  const status = err.status || (err.name === 'MulterError' || /images are allowed/.test(err.message) ? 400 : 500);
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? 'Something went wrong on our side' : err.message });
});

initDb()
  .then(() => app.listen(PORT, () => console.log(`API ready on http://localhost:${PORT}`)))
  .catch((err) => {
    console.error('Could not connect to PostgreSQL. Check DATABASE_URL or the DB_* values in backend/.env.');
    console.error(err.message);
    process.exit(1);
  });
