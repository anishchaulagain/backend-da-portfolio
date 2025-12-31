import { Router } from "express";
import { createProduct, getProducts, updateProduct, deleteProduct } from "../controllers/product.controller";
import { verifyToken } from "../middleware/auth.middleware";

const router = Router();

router.get("/", getProducts); // Public

// Protected Routes
router.post("/", verifyToken as any, createProduct);
router.put("/:id", verifyToken as any, updateProduct);
router.delete("/:id", verifyToken as any, deleteProduct);

export default router;
