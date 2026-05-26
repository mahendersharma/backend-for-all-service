import express from "express";
import productRoutes from "../routes/product.routes.js";
import paymentRoutes from "../routes/payment.routes.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/products", productRoutes)
app.use("/api/payments", paymentRoutes)

export default app;