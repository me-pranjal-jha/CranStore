import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    products:[
        {
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"Product",
                required:true
            },
            quantity:{
                type:Number,
                required:true,
                min:1
            }
        }
    ],
    totalAmount:{
        type:Number,
        required:true,
        min:0
    },
    paymentStatus:{
        type:String,
        enum:["pending","completed","failed"],
        default:"pending"
    },
    orderStatus:{
        type:String,
        enum:["processing","shipped","delivered","cancelled"],
        default:"processing"
    }
} , {timestamps:true});

export const Order = mongoose.model("Order",orderSchema)
