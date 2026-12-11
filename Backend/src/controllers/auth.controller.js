import userModel from "../models/user.model.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import tokenBlacklistModel from "../models/blacklist.model.js";



export async function registerUser(req, res) {
    const{username, email, password} = req.body;

    if(!username || !email || !password){
        return res.status(400).json({
            message:"Please provide username, email and password"
        })
    }

    const isAlreadyExist = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })
    if(isAlreadyExist){
        return res.status(400).json({
            message:"Username or Email already exists"
        })
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hashPassword,
    })

      const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token", token)
    
    
    res.status(200).json({
        message:"User registered successfully",
        user:{
            username: user.username,
            email: user.email
        }
    })
}


export async function login(req, res) {
    const{ email, password} = req.body
    
    const user = await userModel.findOne({email})

    if(!user){
        return res.status(400).json({
            message:"Invalid username or email"
        })
    }

    const isValidPassword = await bcrypt.compare(password, user.password)

    if(!isValidPassword){
        return res.status(400).json({
            message:"Incorrect password"
        })
    }
 const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

   
    res.cookie("token", token)

    res.status(200).json({
        message:"Logged in successfully",
        user:{
            id: user._id,
            user:user.username,
            email:user.email
        }
    })
}

export async function logOut(req, res) {
     const token = req.cookies.token

    if (token) {
        await tokenBlacklistModel.create({ token })
    }

    res.clearCookie("token")

    res.status(200).json({
        message:"Logged out sucessfully"
    })
}

export async function getMe(req, res) {
     const user = await userModel.findById(req.user.id)

    res.status(200).json({
        message:"User fetched successfully",
        user:{
            id: user._id,
            username:user.username,
            email: user.email
        }
    })
}