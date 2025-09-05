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

    return await Product.create(productData);
  }

  async getAllProducts(): Promise<IProduct[]> {
    return await Product.find({});
  }

  async getProductById(id: string): Promise<IProduct | null> {
    return await Product.findById(id);
  }

  async updateProduct(
    id: string,
    productData: {
      name: string;
      quantity: number;
    }
  ): Promise<IProduct> {
    const updatedProduct = await Product.findByIdAndUpdate(id, productData, {
      new: true,
      runValidators: true,
    });

    if (!updatedProduct) {
      throw new Error(`Product with id ${id} not found`);
    }

    return updatedProduct;
  }

  async deleteProduct(id: string): Promise<IProduct> {
    const deletedProduct = await Product.findByIdAndDelete(id);
    if (!deletedProduct) {
      throw new Error(`Product with id ${id} not found`);
    }
    return deletedProduct;
  }
}
