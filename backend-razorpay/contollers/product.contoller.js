import productModel from "../models/profuct.model.js";

async function createProduct(req, res) {
    console.log(req.body);
    try {
        const {name, image, description, price:{amount, currency}, category} = req.body;
        const product = await productModel.create({
            name,
            image,
            description,
            price: {
                amount,
                currency
            },
            category
        })
        res.status(201).json({
            message: "Product created successfully",
            data: product
        })
    }
    catch (error) {
        res.status(500).json({
            message: "Error creating product",
            error: error.message
        })
    }
}


async function getItem(req, res) {
    try {
        const products = await productModel.findOne().lean().exec();
        res.status(200).json({
            message: "Product retrieved successfully",
           products
        })
    }
    catch (error) {
        res.status(500).json({
            message: "Error retrieving product",
            error: error.message
        })
    }
}

export {createProduct, getItem};