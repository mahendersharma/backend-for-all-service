import express from "express";
const router = express.Router();
import {createOrder,verifyPayment} from "../contollers/payment.controller.js";

router.post("/create-order", createOrder)
router.post("/verify", verifyPayment)


export default router;
