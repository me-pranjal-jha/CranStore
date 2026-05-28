import { Cart } from '../models/cart.model.js'

// Add to cart
export const AddtoCart = async (req,res)=>{

    try {

        const userId = req.user;

        const { productId, quantity } = req.body;

        // Check whether user's cart exists
        let cart = await Cart.findOne({
            user:userId
        });

        // If cart does not exist
        if(!cart)
        {
            cart = new Cart({
                user:userId,

                products:[
                    {
                        product:productId,
                        quantity: quantity || 1
                    }
                ]
            });

            await cart.save();

            return res.status(201).json({
                message:"Items added to cart successfully!",
                cart
            });
        }

        // Check if product already exists
        const ExistingProduct =
        cart.products.find(
            (items)=>
            items.product.toString() === productId
        );

        // If already exists
        if(ExistingProduct)
        {
            ExistingProduct.quantity += quantity || 1;
        }

        // Else add new product
        else {

            cart.products.push({
                product:productId,
                quantity: quantity || 1
            });
        }

        // Save updated cart
        await cart.save();

        return res.status(200).json({
            message:"Cart updated successfully!",
            cart
        });

    } catch(error) {

        return res.status(500).json({
            message:"Something went wrong",
            error
        });
    }
}

export const getCart = async(req,res)=>{

    try {

        const userId = req.user;

        const cart = await Cart.findOne({
            user:userId
        }).populate("products.product");

        if(!cart)
        {
            return res.status(404).json({
                message:"Cart is empty"
            });
        }

        return res.status(200).json(cart);

    } catch(error) {

        return res.status(500).json({
            message:"Something went wrong",
            error
        });
    }
}

export const deleteItem = async(req,res)=>{

    try {

        const userId = req.user;

        const { productId } = req.params;

        // Find user's cart
        const cart = await Cart.findOne({
            user:userId
        });

        if(!cart)
        {
            return res.status(404).json({
                message:"Cart not found"
            });
        }

        // Check if product exists in cart
        const existingProduct =
        cart.products.find(
            (item)=>
            item.product.toString() === productId
        );

        if(!existingProduct)
        {
            return res.status(404).json({
                message:"No such item in cart"
            });
        }

        // Remove item from cart
        cart.products =
        cart.products.filter(
            (item)=>
            item.product.toString() !== productId
        );

        await cart.save();

        return res.status(200).json({
            message:"Item removed successfully",
            cart
        });

    } catch(error) {

        return res.status(500).json({
            message:"Something went wrong",
            error
        });
    }
}