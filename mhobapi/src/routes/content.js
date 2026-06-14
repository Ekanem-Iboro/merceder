import { Router } from 'express';
import db from '../data/db.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

function parseContent(row) {
  if (!row) return null;
  const result = { ...row };
  for (const key of ['homepage', 'about', 'training', 'ecosystem']) {
    try { result[key] = JSON.parse(row[key]); } catch { result[key] = {}; }
  }
  return result;
}

router.get('/', async (req, res) => {
  try {
    let c = await db.getAll('content');
    if (c.length === 0) {
      return res.json({});
    }
    const parsed = parseContent(c[0]);
    const { id, ...content } = parsed;
    res.json(content);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:section', authenticate, async (req, res) => {
  try {
    const { section } = req.params;
    const validSections = ['homepage', 'about', 'training', 'ecosystem'];
    if (!validSections.includes(section)) {
      return res.status(400).json({ error: `Invalid section. Must be one of: ${validSections.join(', ')}` });
    }
    let c = await db.getAll('content');
    if (c.length === 0) {
      const data = {
        id: '1',
        homepage: JSON.stringify(section === 'homepage' ? req.body : {}),
        about: JSON.stringify(section === 'about' ? req.body : {}),
        training: JSON.stringify(section === 'training' ? req.body : {}),
        ecosystem: JSON.stringify(section === 'ecosystem' ? req.body : {}),
      };
      await db.create('content', data);
    } else {
      await db.update('content', c[0].id, { [section]: JSON.stringify(req.body) });
    }
    const updated = await db.getAll('content');
    const parsed = parseContent(updated[0]);
    const { id, ...content } = parsed;
    res.json(content);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
