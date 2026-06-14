import { Router } from 'express';
import db from '../data/db.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();
router.use(authenticate);

router.get('/', async (req, res) => {
  try {
    let s = await db.getAll('settings');
    if (s.length === 0) {
      return res.json({});
    }
    res.json(s[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/', async (req, res) => {
  try {
    let s = await db.getAll('settings');
    if (s.length === 0) {
      await db.create('settings', { id: '1', ...req.body });
    } else {
      await db.update('settings', s[0].id, req.body);
    }
    const updated = await db.getAll('settings');
    res.json(updated[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
