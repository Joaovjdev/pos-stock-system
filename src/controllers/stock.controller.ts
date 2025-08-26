import { Request, Response } from "express";
import { StockService } from "../services/stock.service";

export class StockController {
  static async createProduct(req: Request, res: Response) {
    try {
      const { name, quantity } = req.body;

      const product = await StockService.createProduct({ name, quantity });

      res.status(201).json(product);
    } catch (error) {
      res.status(500).json({ message: "Error creating product" });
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
}
