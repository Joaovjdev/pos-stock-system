import { Router } from "express";
import { StockController } from "../controllers/stock.controller";
import { productSchema } from "../schemas/product.schema";
import { validate } from "../middlewares/validate";

const router = Router();

router.post(
  "/stock/products",
  validate(productSchema),
  StockController.createProduct
);

router.get("/stock/products", StockController.getAllProducts);

router.put("/stock/products/:id", StockController.updateProduct);

router.delete("/stock/products/:id", StockController.deleteProduct);

export default router;
