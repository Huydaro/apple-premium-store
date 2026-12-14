const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

// រកទីតាំង Folder frontend/images ដោយស្វ័យប្រវត្តិ (ដើរទាំងក្នុង backend/src/ និង backend/)
const FRONTEND_DIR = fs.existsSync(path.join(__dirname, '../../frontend'))
  ? path.join(__dirname, '../../frontend')
  : path.join(__dirname, '../frontend');
const IMAGES_DIR = path.join(FRONTEND_DIR, 'images');

const ALLOWED_MIME = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/avif': '.avif'
};

const MAX_BYTES = 10 * 1024 * 1024; // 10MB ក្នុង ១ រូប

const toSlug = (str) =>
  String(str || 'item')
    .toLowerCase()
    .replace(/["'()\/]+/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'item';

// POST /api/admin/upload-image
router.post('/upload-image', (req, res) => {
  try {
    const auth = req.headers.authorization || '';
    if (!auth.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'សូម Sign In ជា Admin ជាមុនសិន' });
    }

    const { modelName, label, dataUrl } = req.body || {};
    if (!modelName || !dataUrl) {
      return res.status(400).json({ message: 'ខ្វះឈ្មោះម៉ូដែល ឬទិន្នន័យរូបភាព' });
    }

    const match = String(dataUrl).match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) {
      return res.status(400).json({ message: 'ទម្រង់រូបភាពមិនត្រឹមត្រូវ (សូមប្រើ JPG, PNG, WEBP)' });
    }

    const mime = match[1].toLowerCase();
    const ext = ALLOWED_MIME[mime];
    if (!ext) {
      return res.status(400).json({ message: `មិនគាំទ្រប្រភេទ File នេះទេ (${mime})` });
    }

    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.length > MAX_BYTES) {
      return res.status(413).json({ message: 'រូបភាពធំជាង 10MB — សូមជ្រើសរូបតូចជាងនេះ' });
    }

    const modelSlug = toSlug(modelName);
    const labelSlug = toSlug(label || 'photo');
    const targetDir = path.join(IMAGES_DIR, modelSlug);
    fs.mkdirSync(targetDir, { recursive: true });

    const fileName = `${labelSlug}-${Date.now()}-${Math.floor(Math.random() * 1000)}${ext}`;
    fs.writeFileSync(path.join(targetDir, fileName), buffer);

    return res.json({
      url: `/images/${modelSlug}/${fileName}`,
      fileName,
      savedTo: `frontend/images/${modelSlug}/${fileName}`
    });
  } catch (err) {
    console.error('Upload error:', err);
    return res.status(500).json({ message: 'បរាជ័យក្នុងការរក្សាទុករូបភាព' });
  }
});

module.exports = router;