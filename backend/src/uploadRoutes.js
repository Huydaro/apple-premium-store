const express = require('express');
const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const router = express.Router();

const FRONTEND_DIR = fs.existsSync(path.join(__dirname, '../../frontend'))
  ? path.join(__dirname, '../../frontend')
  : path.join(__dirname, '../frontend');
const IMAGES_DIR = path.join(FRONTEND_DIR, 'images');
const GALLERY_JS_PATH = path.join(FRONTEND_DIR, 'gallery-links.js');

const ALLOWED_MIME = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/avif': '.avif',
  'image/gif': '.gif'
};

const MAX_BYTES = 15 * 1024 * 1024; // 15MB ក្នុង ១ រូប

const toSlug = (str) =>
  String(str || 'item')
    .toLowerCase()
    .replace(/["'()\/]+/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'photo';

function saveBase64ImageToDisk(modelName, label, dataUrl) {
  const match = String(dataUrl || '').match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!match) {
    throw new Error('ទម្រង់រូបភាពមិនត្រឹមត្រូវ (សូមប្រើ JPG, PNG, WEBP)');
  }

  const mime = match[1].toLowerCase();
  const ext = ALLOWED_MIME[mime];
  if (!ext) {
    throw new Error(`មិនគាំទ្រប្រភេទ File នេះទេ (${mime})`);
  }

  const buffer = Buffer.from(match[2], 'base64');
  if (!buffer.length) {
    throw new Error('File រូបភាពទទេ មិនអាច Upload បានទេ');
  }
  if (buffer.length > MAX_BYTES) {
    throw new Error('រូបភាពធំជាង 15MB — សូមជ្រើសរូបតូចជាងនេះ');
  }

  const modelSlug = toSlug(modelName);
  const labelSlug = toSlug(label || 'photo');
  const targetDir = path.join(IMAGES_DIR, modelSlug);
  fs.mkdirSync(targetDir, { recursive: true });

  const fileName = `${labelSlug}-${Date.now()}-${Math.floor(Math.random() * 10000)}${ext}`;
  fs.writeFileSync(path.join(targetDir, fileName), buffer);

  return {
    url: `/images/${modelSlug}/${fileName}`,
    fileName,
    savedTo: `frontend/images/${modelSlug}/${fileName}`
  };
}

// 1) POST /api/admin/upload-image — Upload ១ រូប និងរក្សាទុកក្នុង ProductImage (DataGrip)
router.post('/upload-image', async (req, res) => {
  try {
    const { productId, modelName, label, color, dataUrl, sortOrder } = req.body || {};
    if (!modelName || !dataUrl) {
      return res.status(400).json({ message: 'ខ្វះឈ្មោះម៉ូដែល ឬទិន្នន័យរូបភាព' });
    }

    const saved = saveBase64ImageToDisk(modelName, label || color || 'photo', dataUrl);

    if (productId) {
      const existingCount = await prisma.productImage.count({ where: { productId } });
      if (existingCount < 10) {
        await prisma.productImage.create({
          data: {
            productId,
            color: color ? String(color).trim() : null,
            imageUrl: saved.url,
            sortOrder: Number(sortOrder || existingCount + 1)
          }
        });
      }
    }

    return res.json(saved);
  } catch (err) {
    console.error('Upload image error:', err);
    return res.status(400).json({ message: err.message || 'បរាជ័យក្នុងការ Upload រូបភាព' });
  }
});

// 2) POST /api/admin/upload-multiple — Upload ច្រើនរូបក្នុងពេលតែមួយ
router.post('/upload-multiple', async (req, res) => {
  try {
    const { productId, modelName, files } = req.body || {};
    if (!modelName || !Array.isArray(files) || !files.length) {
      return res.status(400).json({ message: 'សូមជ្រើសរើសរូបភាពយ៉ាងតិច ១ សន្លឹក' });
    }

    const uploaded = [];
    for (let i = 0; i < Math.min(files.length, 10); i++) {
      const item = files[i];
      const saved = saveBase64ImageToDisk(modelName, item.label || item.color || `photo-${i + 1}`, item.dataUrl);
      uploaded.push({ ...saved, color: item.color || null });
    }

    if (productId && uploaded.length) {
      const existingCount = await prisma.productImage.count({ where: { productId } });
      const spaceLeft = Math.max(0, 10 - existingCount);
      const toInsert = uploaded.slice(0, spaceLeft).map((u, idx) => ({
        productId,
        color: u.color ? String(u.color).trim() : null,
        imageUrl: u.url,
        sortOrder: existingCount + idx + 1
      }));
      if (toInsert.length) {
        await prisma.productImage.createMany({ data: toInsert });
      }
    }

    return res.json({ uploaded });
  } catch (err) {
    console.error('Batch upload error:', err);
    return res.status(400).json({ message: err.message || 'បរាជ័យក្នុងការ Upload រូបភាពច្រើនសន្លឹក' });
  }
});

// 3) POST /api/admin/delete-image — លុបរូបពី Folder និងតារាង ProductImage (DataGrip)
router.post('/delete-image', async (req, res) => {
  try {
    const url = String(req.body?.url || '').trim();
    const productId = req.body?.productId ? String(req.body.productId) : null;

    if (url) {
      await prisma.productImage.deleteMany({
        where: {
          imageUrl: url,
          ...(productId ? { productId } : {})
        }
      });
    }

    if (url.startsWith('/images/')) {
      const relPath = url.replace(/^\/images\//, '');
      const fullPath = path.resolve(IMAGES_DIR, relPath);
      if (fullPath.startsWith(path.resolve(IMAGES_DIR)) && fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath);
      }
    }

    return res.json({ ok: true, deleted: url });
  } catch (err) {
    console.error('Delete image error:', err);
    return res.status(500).json({ message: 'មិនអាចលុបរូបភាពបានទេ' });
  }
});

// 4) POST /api/admin/save-gallery — រក្សាទុកចូល MySQL ProductImage (DataGrip) + gallery-links.js
router.post('/save-gallery', async (req, res) => {
  try {
    const { productId, colorsObj, extraArr, modelData, colorHex } = req.body || {};

    // A) រក្សាទុកចូលតារាង ProductImage ក្នុង MySQL (សម្រាប់ DataGrip)
    if (productId && (colorsObj || extraArr)) {
      const rows = [];
      const seen = new Set();
      let order = 1;

      if (colorsObj && typeof colorsObj === 'object') {
        for (const [cName, url] of Object.entries(colorsObj)) {
          const cleanUrl = String(url || '').trim();
          if (cleanUrl && !seen.has(cleanUrl) && rows.length < 10) {
            seen.add(cleanUrl);
            rows.push({
              productId,
              color: String(cName).trim(),
              imageUrl: cleanUrl,
              sortOrder: order++
            });
          }
        }
      }

      if (Array.isArray(extraArr)) {
        for (const url of extraArr) {
          const cleanUrl = String(url || '').trim();
          if (cleanUrl && !seen.has(cleanUrl) && rows.length < 10) {
            seen.add(cleanUrl);
            rows.push({
              productId,
              color: null,
              imageUrl: cleanUrl,
              sortOrder: order++
            });
          }
        }
      }

      await prisma.$transaction([
        prisma.productImage.deleteMany({ where: { productId } }),
        ...(rows.length ? [prisma.productImage.createMany({ data: rows })] : [])
      ]);
    }

    // B) សរសេរ Backup ចូល frontend/gallery-links.js
    if (modelData && typeof modelData === 'object') {
      const safeColors = colorHex && typeof colorHex === 'object' ? colorHex : {};
      const fileContent = `// =============================================================================
// APPLE PREMIUM STORE — SYNCED MEDIA CATALOG (MySQL ProductImage + Local)
// Updated: ${new Date().toISOString()}
// =============================================================================
(() => {
  'use strict';

  const STORAGE_KEY = 'aps_model_media_v2';
  const MAX_GALLERY = 10;

  const MODEL_DATA = ${JSON.stringify(modelData, null, 2)};

  const COLOR_HEX = ${JSON.stringify(safeColors, null, 2)};

  const normalizeModelKey = (name) =>
    String(name || '')
      .toLowerCase()
      .replace(/["'()\\/-]/g, ' ')
      .replace(/\\binch\\b/g, '')
      .replace(/\\s+/g, ' ')
      .trim();

  const parseColors = (colorStr) =>
    String(colorStr || '')
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

  const getColorHex = (name) =>
    COLOR_HEX[String(name || '').toLowerCase().trim()] || '#d2d2d7';

  const getSavedModelOverrides = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  };

  const saveModelMedia = (modelName, colorsObj, extraArr) => {
    const key = normalizeModelKey(modelName);
    if (!key) return;
    const all = getSavedModelOverrides();
    const cleanColors = {};
    for (const [k, v] of Object.entries(colorsObj || {})) {
      cleanColors[k] = String(v || '').trim();
    }
    all[key] = {
      colors: cleanColors,
      extra: (extraArr || []).map((u) => String(u || '').trim()).filter(Boolean)
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  };

  const resolveModelEntry = (modelName) => {
    const key = normalizeModelKey(modelName);
    if (MODEL_DATA[key]) return { key, entry: MODEL_DATA[key] };
    const sortedKeys = Object.keys(MODEL_DATA).sort((a, b) => b.length - a.length);
    for (const mk of sortedKeys) {
      if (key.includes(mk)) return { key: mk, entry: MODEL_DATA[mk] };
    }
    return { key, entry: { colors: {}, extra: [] } };
  };

  const findColorValue = (obj, colorName) => {
    if (!obj || !colorName) return '';
    if (obj[colorName]) return String(obj[colorName]).trim();
    const target = colorName.toLowerCase().trim();
    for (const [k, v] of Object.entries(obj)) {
      if (k.toLowerCase().trim() === target && v) return String(v).trim();
    }
    return '';
  };

  const getMergedModelMedia = (p) => {
    const { key, entry } = resolveModelEntry(p?.name);
    const override = getSavedModelOverrides()[key];
    const productColors = parseColors(p?.color);
    const baseColors = Object.keys(entry.colors || {});
    const colorList = productColors.length ? productColors : baseColors;

    // 1. ទាញរូបភាពពី MySQL ProductImage (DataGrip) ជាអាទិភាពទី ១
    const dbImages = Array.isArray(p?.images) ? p.images : [];
    const dbColors = {};
    const dbExtra = [];
    for (const img of dbImages) {
      if (!img?.imageUrl) continue;
      if (img.color) dbColors[img.color] = img.imageUrl;
      else dbExtra.push(img.imageUrl);
    }

    const colors = {};
    for (const c of colorList) {
      const fromDb = findColorValue(dbColors, c);
      if (fromDb) {
        colors[c] = fromDb;
      } else if (dbImages.length > 0) {
        colors[c] = '';
      } else {
        const hasOv = override?.colors && Object.prototype.hasOwnProperty.call(override.colors, c);
        colors[c] = hasOv ? String(override.colors[c] || '').trim() : findColorValue(entry.colors, c);
      }
    }

    const extra = dbImages.length > 0
      ? dbExtra
      : (override && Array.isArray(override.extra) ? override.extra : entry.extra || [])
          .map((u) => String(u || '').trim())
          .filter(Boolean);

    return { colors, extra };
  };

  const getProductGalleryItems = (p) => {
    const { colors, extra } = getMergedModelMedia(p);
    const items = [];
    const seen = new Set();

    for (const [colorName, url] of Object.entries(colors)) {
      if (url && !seen.has(url)) {
        seen.add(url);
        items.push({ url, label: colorName });
      }
    }
    for (const url of extra) {
      if (url && !seen.has(url)) {
        seen.add(url);
        items.push({ url, label: p?.name || 'Apple' });
      }
    }
    return items.slice(0, MAX_GALLERY);
  };

  const getProductGallery = (p) => getProductGalleryItems(p).map((item) => item.url);

  const getColorImageUrl = (p, colorName) => {
    const { colors } = getMergedModelMedia(p);
    return findColorValue(colors, colorName) || getProductGallery(p)[0] || '';
  };

  Object.assign(window, {
    MODEL_DATA,
    COLOR_HEX,
    normalizeModelKey,
    parseColors,
    getColorHex,
    getSavedModelOverrides,
    saveModelMedia,
    getMergedModelMedia,
    getProductGalleryItems,
    getProductGallery,
    getColorImageUrl
  });
})();
`;
      fs.writeFileSync(GALLERY_JS_PATH, fileContent, 'utf8');
    }

    return res.json({ ok: true, savedTo: 'MySQL ProductImage (DataGrip) & gallery-links.js' });
  } catch (err) {
    console.error('Save gallery error:', err);
    return res.status(500).json({ message: err.message || 'បរាជ័យក្នុងការរក្សាទុករូបភាព' });
  }
});

module.exports = router;