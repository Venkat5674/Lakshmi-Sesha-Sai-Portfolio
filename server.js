import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 6;
const rateBuckets = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    return false;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return true;
}

async function persistInquiry(entry) {
  const dataDir = path.resolve(__dirname, 'data');
  const filePath = path.join(dataDir, 'inquiries.json');
  await fs.mkdir(dataDir, { recursive: true });
  let existing = [];
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch {
    existing = [];
  }
  existing.push(entry);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf8');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      return res.status(429).json({
        error: 'Too many submissions in a short period. Please try again in a minute.',
      });
    }

    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      return res.status(400).json({ error: 'Please provide a valid name (2–120 characters).' });
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 180) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (subject.length < 3 || subject.length > 180) {
      return res.status(400).json({ error: 'Please provide a subject (3–180 characters).' });
    }
    if (message.length < 10 || message.length > 4000) {
      return res.status(400).json({ error: 'Please enter a message between 10 and 4000 characters.' });
    }

    const entry = {
      id: `INQ-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
      name,
      email,
      subject,
      message,
      receivedAt: new Date().toISOString(),
    };

    try {
      await persistInquiry(entry);
    } catch (err) {
      console.error('Failed to persist contact inquiry:', err);
    }

    return res.status(201).json({
      ok: true,
      id: entry.id,
      receivedAt: entry.receivedAt,
      message: 'Thank you for reaching out! Your message has been received.',
    });
  });

  if (IS_PROD) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
