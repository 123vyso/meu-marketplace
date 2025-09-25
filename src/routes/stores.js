import express from "express";
import { prisma } from "../prisma/client.js";

const router = express.Router();

// Criar loja
router.post("/", async (req, res) => {
  try {
    const { name, userId } = req.body;
    const store = await prisma.store.create({
      data: { name, userId: Number(userId) },
    });
    res.status(201).json(store);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Buscar loja + dono + produtos
router.get("/:id", async (req, res) => {
  try {
    const store = await prisma.store.findUnique({
      where: { id: Number(req.params.id) },
      include: { user: true, products: true },
    });
    if (!store) return res.status(404).json({ error: "Loja não encontrada" });
    res.json(store);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Atualizar loja
router.put("/:id", async (req, res) => {
  try {
    const { name } = req.body;
    const store = await prisma.store.update({
      where: { id: Number(req.params.id) },
      data: { name },
    });
    res.json(store);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Deletar loja
router.delete("/:id", async (req, res) => {
  try {
    await prisma.store.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Loja deletada com sucesso" });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;
