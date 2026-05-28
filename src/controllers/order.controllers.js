import { Order } from "../models/order.model.js";
import { Product } from "../models/product.model.js";

export const BuyNow = async(req,res)=>{

    const userId = req.userId
    const { productId } = req.params;
    const { quantity } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    if(quantity <= 0){
        return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const qty = Number(quantity) || 1;

    if (product.stock < qty) {
        return res.status(400).json({ message: "Insufficient stock" });
    }

    const orderedProduct =  new Order({
        user:userId,
        products:[
           {
            product:productId,
            quantity:quantity || 1
           }
        ]
    });

    product.stock -= qty;
    await product.save();
    await orderedProduct.save();
    return res.status(201).json({
        message:"Order placed successfully!",
        order:orderedProduct
    });

}