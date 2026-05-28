import mongoose from "mongoose";



async function connectDB(){
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("MongoDB connected successfully");
        
    } catch (error) {
        console.log("MongoDB connection Error",error);
        
        
    }
}
export default connectDB;