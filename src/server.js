import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

app.use(express.json());
app.use(express.static(rootDir));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, app: 'ShopStream' });
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(rootDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`ShopStream running at http://localhost:${PORT}`);
});
