import { Product } from "../interfaces/product.types";
import { StockRepository } from "../repositories/stock.repository";

export class StockService {
  private static stockRepository = new StockRepository();

  static async createProduct(product: Product) {
    // Validação de negócio
    if (!product.name || product.name.trim().length === 0) {
      throw new Error("Product name is required");
    }

    if (product.quantity < 0) {
      throw new Error("Quantity cannot be negative");
    }

    const createdProduct = await StockService.stockRepository.createProduct(
      product
    );
    return createdProduct;
  }

  static async getAllProducts() {
    const products = await StockService.stockRepository.getAllProducts();
    return products;
  }

  static async updateProduct(id: string, product: Product) {
    // Validação de negócio
    if (!id || id.trim().length === 0) {
      throw new Error("Product ID is required");
    }

    if (!product.name || product.name.trim().length === 0) {
      throw new Error("Product name is required");
    }

    if (product.quantity < 0) {
      throw new Error("Quantity cannot be negative");
    }

    const updatedProduct = await StockService.stockRepository.updateProduct(
      id,
      product
    );
    return updatedProduct;
  }

  static async deleteProduct(id: string) {
    // Validação de negócio
    if (!id || id.trim().length === 0) {
      throw new Error("Product ID is required");
    }

    // Verificar se o produto existe antes de deletar
    const existingProduct = await StockService.stockRepository.getProductById(
      id
    );
    if (!existingProduct) {
      throw new Error("Product not found");
    }

    const deletedProduct = await StockService.stockRepository.deleteProduct(id);
    return deletedProduct;
  }
}
