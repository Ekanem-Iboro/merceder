import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../data/db.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();
router.use(authenticate);

router.get('/', async (req, res) => {
  try {
    const users = await db.getAll('users');
    const safe = users.map(({ password, ...u }) => u);
    res.json(safe);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, email, role, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password required' });
    }
    const user = {
      id: uuidv4(),
      name,
      email,
      role: role || 'Editor',
      status: req.body.status || 'Active',
      password,
    };
    const created = await db.create('users', user);
    const { password: _, ...safe } = created;
    res.status(201).json(safe);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updates = { ...req.body };
    const existing = await db.getById('users', req.params.id);
    if (!existing) return res.status(404).json({ error: 'User not found' });
    if (!updates.password) delete updates.password;
    const updated = await db.update('users', req.params.id, updates);
    const { password, ...safe } = updated;
    res.json(safe);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const existing = await db.getById('users', req.params.id);
    if (!existing) return res.status(404).json({ error: 'User not found' });
    if (existing.role === 'Admin') {
      return res.status(403).json({ error: 'Cannot delete the primary admin' });
    }
    await db.remove('users', req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
