import express from "express";
import { prisma } from "../prisma/client.js";

const router = express.Router();

// Criar usuário
router.post("/", async (req, res) => {
  try {
    const { email, name } = req.body;
    const user = await prisma.user.create({ data: { email, name } });
    res.status(201).json(user);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Listar todos
router.get("/", async (req, res) => {
  const users = await prisma.user.findMany({ include: { store: true } });
  res.json(users);
});

// Atualizar
router.put("/:id", async (req, res) => {
  try {
    const { name } = req.body;
    const user = await prisma.user.update({
      where: { id: Number(req.params.id) },
      data: { name },
    });
    res.json(user);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Deletar
router.delete("/:id", async (req, res) => {
  try {
    await prisma.user.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Usuário deletado com sucesso" });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;
