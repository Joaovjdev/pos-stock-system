import { Product } from "../interfaces/product.types";
import { StockRepository } from "../repositories/stock.repository";

export class StockService {
  private static stockRepository = new StockRepository();

  static async createProduct(product: Product) {
    const createdProduct = await StockService.stockRepository.createProduct(
      product
    );
    return createdProduct;
  }

  static async getAllProducts() {
    const products = await StockService.stockRepository.getAllProducts();
    return products;
  }
}
