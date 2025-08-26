import { Product, IProduct } from "../models/stock.models";

export class StockRepository {
  async createProduct(productData: {
    name: string;
    quantity: number;
  }): Promise<IProduct> {
    // Verifica se produto já existe
    const existingProduct = await Product.findOne({ name: productData.name });

    if (existingProduct) {
      // Atualiza a quantidade se já existir
      existingProduct.quantity += productData.quantity;
      return await existingProduct.save();
    }

    // Cria novo produto se não existir
    return await Product.create(productData);
  }

  async getAllProducts(): Promise<IProduct[]> {
    return await Product.find({});
  }
}
