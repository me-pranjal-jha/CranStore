import {User} from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateAccessToken, generateRefreshToken } from "../utils/generateTokens.js";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser"; 
 
export const signup = async (req,res)=>{
    const{name,email,password} = req.body;
    
    if(!name || !email || !password)
    {
        return res.status(400).json({message:"All fields are required"});
    }

    const ExistingUser = await User.findOne({email:email});

    if(ExistingUser)
    {
        return res.status(400).json({message:"User already exists"});
    }

    if(password.length < 6)
    {
        return res.status(400).json({message:"Password length should be at least 6 characters"});
    }

    const HashedPassword = await bcrypt.hash(password,10);

    const user = new User({
        name,
        email,
        password: HashedPassword
    });

    await user.save();
    return res.status(201).json({
        message:"User created successfully", 
        id: user._id,
        name: user.name,
        email: user.email
    });
}

export const login = async (req,res)=>{
    const {email,password} = req.body;
    if(!email || !password)    {
        return res.status(400).json({message:"All fields are required"});
    }

    const IsExistingUser = await User.findOne({email:email});

    if(!IsExistingUser)    {
        return res.status(400).json({message:"User does not exist"});
    }

    const IsPasswordCorrct = await bcrypt.compare(password,IsExistingUser.password);

    if(!IsPasswordCorrct)    {
        return res.status(400).json({message:"Invalid credentials"});
    }

    const accessToken = generateAccessToken(IsExistingUser);
    const refreshToken = generateRefreshToken(IsExistingUser);

    res.cookie('refreshToken' , refreshToken, {
        httpOnly: true, //accessible only by the server, not accessible by JavaScript(prevents XSS attacks)
        secure: false, // Set to true in production (requires HTTPS)
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });
    res.status(200).json({
        message: "Login successful",
        id: IsExistingUser._id,
        name: IsExistingUser.name,
        email: IsExistingUser.email,
        accessToken
    });
    
}    

//Protected Route Controller
export const protect = (req,res,next)=>{
    try {

        const authHeader = req.headers.authorization;

        if(!authHeader || !authHeader.startsWith("Bearer "))
        {
            return res.status(401).json({
                message:"Unauthorized"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.MY_ACCESS_TOKEN_SECRET
        );

        req.user = decoded.id;

        next();

    } catch (error) {

        return res.status(401).json({
            message:"Unauthorized"
        });
    }
}

//New Access Token using Refresh Token
export const refresh = (req,res)=>{

    const token =
    req.cookies.refreshToken;

    if(!token)
    {
        return res
        .status(401)
        .json({
            message:
            "No refresh token"
        });
    }
    try{

        const decoded=
        jwt.verify(
            token,
            process.env
            .MY_REFRESH_TOKEN_SECRET
        );

        const newAccessToken=
        generateAccessToken(
            decoded.id
        );

        const accessToken = newAccessToken;

        res.status(200)
        .json({
            accessToken:
            newAccessToken
        });

    }catch(error){

        return res
        .status(401)
        .json({
            message:
            "Invalid refresh token"
        });
    }
}

export const logout = (req,res)=>{
    res.clearCookie('refreshToken');
    res.status(200).json({message: "Logged out successfully"});
};

export const adminOnly = (req,res,next)=>{
    if(req.user.role !== "admin")
    {
        return res.status(403).json({message:"Forbidden: Admins only"});
    }
    next();
}