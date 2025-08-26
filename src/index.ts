import dotenv from "dotenv";
import express from "express";
import { connectDB } from "./config/database";
import stockRoutes from "./routers/stock.routes";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Rotas
app.use("/api", stockRoutes);

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
      console.log(`📊 API disponível em http://localhost:${PORT}/api`);
    });
  } catch (error) {
    console.log("❌ Erro ao iniciar servidor:", error);
  }
};

startServer();
