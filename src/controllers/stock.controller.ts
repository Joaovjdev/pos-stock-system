import { Request, Response } from "express";
import { StockService } from "../services/stock.service";

export class StockController {
  static async createProduct(req: Request, res: Response) {
    try {
      const { name, quantity } = req.body;
      const product = await StockService.createProduct({ name, quantity });
      res.status(201).json(product);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Error creating product" });
      }
    }
  }

  static async getAllProducts(req: Request, res: Response) {
    try {
      const products = await StockService.getAllProducts();
      res.status(200).json(products);
    } catch (error) {
      res.status(500).json({ message: "Error fetching products" });
    }
  }

  static async updateProduct(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { name, quantity } = req.body;
      const product = await StockService.updateProduct(id, { name, quantity });
      res.status(200).json(product);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Error updating product" });
      }
    }
  }

  static async deleteProduct(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const product = await StockService.deleteProduct(id);
      res
        .status(200)
        .json({ message: "Product deleted successfully", product });
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Error deleting product" });
      }
    }
  }
}
