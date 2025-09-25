import express from "express";
import { prisma } from "../prisma/client.js";

const router = express.Router();

// Criar produto
router.post("/", async (req, res) => {
  try {
    const { name, price, storeId } = req.body;
    const product = await prisma.product.create({
      data: { name, price: Number(price), storeId: Number(storeId) },
    });
    res.status(201).json(product);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Listar produtos + loja + dono
router.get("/", async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      include: { store: { include: { user: true } } },
    });
    res.json(products);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Atualizar produto
router.put("/:id", async (req, res) => {
  try {
    const { name, price } = req.body;
    const product = await prisma.product.update({
      where: { id: Number(req.params.id) },
      data: { name, price: Number(price) },
    });
    res.json(product);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Deletar produto
router.delete("/:id", async (req, res) => {
  try {
    await prisma.product.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Produto deletado com sucesso" });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;
