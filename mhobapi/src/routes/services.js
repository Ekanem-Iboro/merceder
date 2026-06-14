import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../data/db.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

function parseService(svc) {
  if (!svc) return null;
  try { svc.features = JSON.parse(svc.features); } catch { svc.features = []; }
  return svc;
}

router.get('/', async (req, res) => {
  try {
    const services = (await db.getAll('services')).map(parseService);
    res.json(services);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const svc = parseService(await db.getById('services', req.params.id));
    if (!svc) return res.status(404).json({ error: 'Service not found' });
    res.json(svc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Name required' });
    const service = {
      id: uuidv4(),
      name,
      icon: req.body.icon || 'Compass',
      description: req.body.description || '',
      features: JSON.stringify(req.body.features || []),
      pricingNote: req.body.pricingNote || '',
      ctaLink: req.body.ctaLink || '/contact',
      status: req.body.status || 'Active',
    };
    const created = await db.create('services', service);
    res.status(201).json(parseService(created));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', authenticate, async (req, res) => {
  try {
    const existing = await db.getById('services', req.params.id);
    if (!existing) return res.status(404).json({ error: 'Service not found' });
    const updates = { ...req.body };
    if (updates.features) updates.features = JSON.stringify(updates.features);
    const updated = await db.update('services', req.params.id, updates);
    res.json(parseService(updated));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', authenticate, async (req, res) => {
  try {
    const ok = await db.remove('services', req.params.id);
    if (!ok) return res.status(404).json({ error: 'Service not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
