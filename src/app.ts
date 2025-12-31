import express from "express";
import { setupSwagger } from "./config/swagger.config";
import userRoutes from "./routes/user.routes";
import productRoutes from "./routes/product.routes";
import authRoutes from "./routes/auth.routes";

import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Swagger initialized ONCE here
setupSwagger(app);

app.use("/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);

export default app;