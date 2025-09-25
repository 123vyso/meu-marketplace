import express from "express";
import usersRouter from "./routes/users.js";
import storesRouter from "./routes/stores.js";
import productsRouter from "./routes/products.js";

const app = express();
app.use(express.json());

// Rotas
app.use("/users", usersRouter);
app.use("/stores", storesRouter);
app.use("/products", productsRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server rodando na porta ${PORT}`));
