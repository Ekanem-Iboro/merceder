import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../data/db.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const leads = await db.getAll('leads');
    res.json(leads);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', authenticate, async (req, res) => {
  try {
    const lead = await db.getById('leads', req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });
    res.json(lead);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, email, type, message } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email required' });
    }
    const lead = {
      id: uuidv4(),
      name,
      email,
      type: type || 'General',
      message: message || '',
      status: 'New',
      date: new Date().toISOString(),
    };
    const created = await db.create('leads', lead);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', authenticate, async (req, res) => {
  try {
    const updated = await db.update('leads', req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Lead not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:id/reply', authenticate, async (req, res) => {
  try {
    const lead = await db.getById('leads', req.params.id);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });

    const { subject, message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required' });

    const reply = {
      id: uuidv4(),
      subject: subject || `Re: ${lead.type} inquiry`,
      message,
      date: new Date().toISOString(),
    };

    let replies = [];
    try { replies = JSON.parse(lead.replies || '[]'); } catch (_) {}
    replies.push(reply);

    await db.update('leads', req.params.id, { replies: JSON.stringify(replies) });

    // Try sending email via SMTP if configured
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const nodemailer = (await import('nodemailer')).default;
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port: parseInt(process.env.SMTP_PORT || '587'),
          secure: process.env.SMTP_SECURE === 'true',
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        });
        await transporter.sendMail({
          from: process.env.SMTP_FROM || process.env.SMTP_USER,
          to: lead.email,
          subject: reply.subject,
          text: message,
          replyTo: process.env.SMTP_FROM || process.env.SMTP_USER,
        });
        reply.sent = true;
      } catch (emailErr) {
        console.error('Failed to send email reply:', emailErr.message);
        reply.sent = false;
      }
    }

    res.json(reply);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', authenticate, async (req, res) => {
  try {
    const ok = await db.remove('leads', req.params.id);
    if (!ok) return res.status(404).json({ error: 'Lead not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
