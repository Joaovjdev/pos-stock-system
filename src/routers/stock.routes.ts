import { Router } from "express";
import { StockController } from "../controllers/stock.controller";
import { productSchema } from "../schemas/product.schema";
import { validate } from "../middlewares/validate";

const router = Router();

router.post(
  "/estoque/products",
  validate(productSchema),
  StockController.createProduct
);

router.get("/estoque/products", StockController.getAllProducts);

export default router;
