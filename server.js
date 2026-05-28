import express from 'express'
import dotenv from 'dotenv'
import db from './src/db/db.js';
import connectDB from './src/db/db.js';
import authRoutes from './src/routes/auth.routes.js';
import cookieParser from 'cookie-parser';
dotenv.config()
const app = express(); 



app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cookieParser());

app.get('/',(req,res)=>{
    res.send("Welcome to E-Commerce API");
})
//auth routes
app.use('/api/auth', authRoutes)



const PORT = process.env.PORT || 3000;
//console.log(process.env.MONGODB_URI);

connectDB()

app.listen(PORT,()=>{
    console.log(`Server is running on PORT http://localhost:${PORT}`);
    
}) 