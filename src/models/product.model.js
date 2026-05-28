import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true,
    },
    description:{
        type:String,
        required:true,
        trim:true,
    },
    price:{
        type:Number,
        required:true,
        min:0,
    },
    stock:{
        type:Number,
        required:true,
        min:0,
    },
    images:{
        type:String,
    },
    ratings:{
        type:Number,
        default:0,
        min:0,
        max:5,
    }
}, {timestamps:true})

export const Product = mongoose.model("Product" , productSchema)