import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
    name: {
        type: String
    },
    image: {
        type: String
    },
    description: {
        type: String
    },
    price: {
        amount: {
            type: Number,
            min: 0
        },
        currency: {
            type: String,
            default: "INR",
            enum: ["INR","USD"]
        }
    },
    category: {
        type: String
    }
})


const Product = mongoose.model("Product", productSchema);
export default Product;