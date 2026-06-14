import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../data/db.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const posts = await db.getAll('blog_posts');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const post = await db.getById('blog_posts', req.params.id);
    if (!post) return res.status(404).json({ error: 'Blog post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const { title, category } = req.body;
    if (!title) return res.status(400).json({ error: 'Title required' });
    const post = {
      id: uuidv4(),
      title,
      category: category || 'General',
      excerpt: req.body.excerpt || '',
      content: req.body.content || '',
      image: req.body.image || '',
      status: req.body.status || 'Draft',
      date: new Date().toISOString(),
      metaTitle: req.body.metaTitle || title,
      metaDescription: req.body.metaDescription || '',
    };
    const created = await db.create('blog_posts', post);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', authenticate, async (req, res) => {
  try {
    const updated = await db.update('blog_posts', req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Blog post not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', authenticate, async (req, res) => {
  try {
    const ok = await db.remove('blog_posts', req.params.id);
    if (!ok) return res.status(404).json({ error: 'Blog post not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
