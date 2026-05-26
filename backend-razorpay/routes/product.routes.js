import express from "express";
const router = express.Router();
import {createProduct,getItem} from "../contollers/product.contoller.js";


router.post("/create", createProduct)
router.get("/item", getItem)


export default router;
