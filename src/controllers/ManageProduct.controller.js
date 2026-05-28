import {Product} from "../models/product.model.js";

export const createProduct = async(req,res)=>{
    
    try {
        const {title , description , price , stock} = req.body;

    if(!title || !description || !price || !stock)
    {
        return res.status(400).json({message:"All fields are required"});
    }

    if(price <= 0)
    {
        return res.status(400).json({message:"Price of the product must be greater than 0"})
    }

    if(stock < 0)
    {
        return res.status(400).json({message:"The stock of the product can never be negative"})
    }

    const product = new Product({
        // title,
        // description,
        // price,
        // stock
        product
    });

    await product.save();
    return res.status(201).json({message:"Product created successfully !",
        title,
        description,
        price,
        stock
    })
    } catch (error) {
        console.log("There was an error while creating the product", error);
        return res.status(500).json({message:"Internal server error"});
    }
}

export const updateProduct = async(req,res)=>{
    
        try {
            const {id} = req.params;
        const {title , description , price , stock} = req.body;
        const product = await Product.findById(id);

        if(product === null || product === undefined)
        {
            return res.status(404).json({message:"Product not found"});
        }

        if(title !== undefined)        
        {
            product.title = title;
        }
        if(description !== undefined)
        {
            product.description = description;
        }
        if(price !== undefined)        
        {
            product.price = price;
        }
        if(stock !== undefined)       
        {
            product.stock = stock;
        }

        await product.save();
        return res.status(200).json({message:"Product updated successfully !",
            title: product.title,
            description: product.description,
            price: product.price,
            stock: product.stock
        })

        } catch (error) {
            return res.status(500).json({message:"Something went wrong while updating",error});
            
        }
}

export const deleteProduct = async(req,res)=>{

    try {

        const { id } = req.params;

        const product = await Product.findById(id);

        if(!product)
        {
            return res.status(404).json({
                message:"Product not found"
            });
        }

        await Product.findByIdAndDelete(id);

        return res.status(200).json({
            message:"Product deleted successfully!"
        });

    } catch(error) {

        return res.status(500).json({
            message:"Something went wrong while deleting",
            error
        });
    }
}

export const getAllProducts = async(req,res)=>{

    try {

        const products = await Product.find();

        return res.status(200).json(products);

    } catch(error) {

        return res.status(500).json({
            message:"Something went wrong while fetching products"
        });
    }
}

export const getProductByID = async(req,res)=>{

    try {

        const { id } = req.params;

        const product = await Product.findById(id);

        if(!product)
        {
            return res.status(404).json({
                message:"Product not found"
            });
        }

        return res.status(200).json(product);

    } catch(error) {

        return res.status(500).json({
            message:"Something went wrong while fetching product"
        });
    }
}