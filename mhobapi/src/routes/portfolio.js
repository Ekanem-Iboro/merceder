import { Router } from "express";
import { v4 as uuidv4 } from "uuid";
import db from "../data/db.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const items = await db.getAll("portfolio");
    items.sort((a, b) => (a.order_index || 0) - (b.order_index || 0));
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const item = await db.getById("portfolio", req.params.id);
    if (!item)
      return res.status(404).json({ error: "Portfolio item not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", authenticate, async (req, res) => {
  try {
    const { client, service, result, image, description, status } = req.body;

    if (!client || !service) {
      return res.status(400).json({ error: "Client and service are required" });
    }

    const items = await db.getAll("portfolio");
    const maxOrder =
      items.length > 0 ? Math.max(...items.map((i) => i.order_index || 0)) : -1;

    const item = {
      id: uuidv4(),
      client,
      service,
      result: result || "",
      image: image || "",
      description: description || "",
      status: status || "Active",
      date: new Date().toISOString(),
      order_index: maxOrder + 1,
    };

    const created = await db.create("portfolio", item);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", authenticate, async (req, res) => {
  try {
    const item = await db.getById("portfolio", req.params.id);
    if (!item)
      return res.status(404).json({ error: "Portfolio item not found" });

    const updated = await db.update("portfolio", req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", authenticate, async (req, res) => {
  try {
    const item = await db.getById("portfolio", req.params.id);
    if (!item)
      return res.status(404).json({ error: "Portfolio item not found" });

    await db.remove("portfolio", req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
