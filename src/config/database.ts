import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  try {
    const mongoURI =
      process.env.MONGO_URI || "mongodb://localhost:27017/caixa-system-api";
    await mongoose.connect(mongoURI);
    console.log("✅ Conectado ao MongoDB");
  } catch (error) {
    console.error("❌ Erro ao conectar ao MongoDB:", error);
    console.log("⚠️  Continuando sem conexão com banco...");
    // Não encerra o servidor, apenas continua sem banco
  }
};
