import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface StoredReel {
  buffer: Buffer;
  mimeType: string;
  fileName: string;
  createdAt: number;
}

const reelStore = new Map<string, StoredReel>();
const REEL_TTL_MS = 15 * 60 * 1000;
const MAX_STORED_REELS = 30;

function cleanupExpiredReels() {
  const now = Date.now();
  for (const [id, entry] of reelStore.entries()) {
    if (now - entry.createdAt > REEL_TTL_MS) {
      reelStore.delete(id);
    }
  }
  while (reelStore.size > MAX_STORED_REELS) {
    const oldestKey = reelStore.keys().next().value;
    if (!oldestKey) break;
    reelStore.delete(oldestKey);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Allow standalone HTML / Mobile WebView APKs to use the HTTPS download bridge
  app.use('/api/reels', (req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  // Upload rendered reel binary so mobile WebViews / APKs can download via real HTTPS URL
  app.post(
    '/api/reels',
    express.raw({
      type: ['video/*', 'application/octet-stream'],
      limit: '80mb',
    }),
    (req, res) => {
      cleanupExpiredReels();

      const body = req.body;
      if (!Buffer.isBuffer(body) || body.length === 0) {
        res.status(400).json({ error: 'Empty video payload.' });
        return;
      }

      const rawName = String(req.query.name || `AutoReel_${Date.now()}.mp4`);
      const safeName = rawName.replace(/[^a-zA-Z0-9._-]/g, '_');
      const headerMime = String(req.headers['content-type'] || '');
      const mimeType = headerMime.includes('webm') ? 'video/webm' : 'video/mp4';

      const id = crypto.randomBytes(10).toString('hex');
      reelStore.set(id, {
        buffer: body,
        mimeType,
        fileName: safeName,
        createdAt: Date.now(),
      });

      res.json({
        id,
        downloadUrl: `/api/reels/${id}/download`,
        watchUrl: `/r/${id}`,
        fileName: safeName,
        sizeBytes: body.length,
      });
    },
  );

  // Inline video stream endpoint with Range support for shared /r/:id watch page
  app.get('/api/reels/:id/stream', (req, res) => {
    cleanupExpiredReels();
    const entry = reelStore.get(req.params.id);
    if (!entry) {
      res.status(404).send('Reel link expired.');
      return;
    }

    const total = entry.buffer.length;
    const range = req.headers.range;
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Type', entry.mimeType);
    res.setHeader('Cache-Control', 'no-store');

    if (range) {
      const match = /bytes=(\d+)-(\d*)/.exec(range);
      if (match) {
        const start = Number(match[1]);
        const end = match[2] ? Math.min(Number(match[2]), total - 1) : total - 1;
        if (start < total && end >= start) {
          res.status(206);
          res.setHeader('Content-Range', `bytes ${start}-${end}/${total}`);
          res.setHeader('Content-Length', String(end - start + 1));
          res.send(entry.buffer.subarray(start, end + 1));
          return;
        }
      }
    }

    res.setHeader('Content-Length', String(total));
    res.send(entry.buffer);
  });

  // Shareable mobile Reel Watch & Save page (for WhatsApp / Facebook / Instagram / Telegram links)
  app.get('/r/:id', (req, res) => {
    cleanupExpiredReels();
    const id = String(req.params.id || '').replace(/[^a-zA-Z0-9_-]/g, '');
    const entry = reelStore.get(id);
    if (!entry) {
      res
        .status(404)
        .send(
          '<!doctype html><html lang="hi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AutoReel</title><style>body{background:#0b0d10;color:#fff;font-family:Arial,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:20px;text-align:center}.card{background:#16191f;border:1px solid #262b35;border-radius:14px;padding:24px;max-width:360px}a{display:inline-block;margin-top:14px;padding:12px 18px;background:#00e676;color:#05140b;font-weight:bold;border-radius:10px;text-decoration:none}</style></head><body><div class="card"><h2>Reel Link Expire Ho Gaya</h2><p style="color:#94a3b8;font-size:14px">Nayi reel banane ke liye AutoReel Pro kholein.</p><a href="/">Open AutoReel Pro</a></div></body></html>',
        );
      return;
    }

    const safeFileName = entry.fileName.replace(/"/g, '');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(`<!doctype html>
<html lang="hi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AutoReel Video</title>
  <meta property="og:title" content="AutoReel Maker Pro Video" />
  <meta property="og:description" content="Watch and download this reel created with AutoReel Maker Pro." />
  <style>
    *{box-sizing:border-box}
    body{background:#0b0d10;color:#fff;font-family:Arial,sans-serif;margin:0;padding:16px;display:flex;flex-direction:column;align-items:center;min-height:100vh}
    .wrap{width:100%;max-width:380px;background:#16191f;border:1px solid #262b35;border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:12px}
    h1{margin:0;font-size:18px;color:#00e676;text-align:center}
    video{width:100%;aspect-ratio:9/16;background:#000;border-radius:12px}
    .btn{display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:10px;font-weight:bold;font-size:15px;text-decoration:none;cursor:pointer}
    .dl{background:#00e676;color:#05140b}
    .mk{background:#22262f;color:#e2e8f0;border:1px solid #333a45}
  </style>
</head>
<body>
  <div class="wrap">
    <h1>AutoReel Video</h1>
    <video src="/api/reels/${id}/stream" controls playsinline autoplay loop></video>
    <a class="btn dl" href="/api/reels/${id}/download" download="${safeFileName}">Save / Download Reel</a>
    <a class="btn mk" href="/">Apni Khud Ki Reel Banayein</a>
  </div>
</body>
</html>`);
  });

  // Real HTTPS attachment download endpoint (works in Android WebView, Median, Chrome, iOS)
  app.head('/api/reels/:id/download', (req, res) => {
    cleanupExpiredReels();
    const entry = reelStore.get(req.params.id);
    if (!entry) {
      res.status(404).end();
      return;
    }
    res.setHeader('Content-Type', entry.mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${entry.fileName}"`);
    res.setHeader('Content-Length', String(entry.buffer.length));
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).end();
  });

  app.get('/api/reels/:id/download', (req, res) => {
    cleanupExpiredReels();
    const entry = reelStore.get(req.params.id);
    if (!entry) {
      res.status(404).send('Reel link expired. Please create the reel again.');
      return;
    }

    res.setHeader('Content-Type', entry.mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${entry.fileName}"`);
    res.setHeader('Content-Length', String(entry.buffer.length));
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    res.send(entry.buffer);
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AutoReel server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
