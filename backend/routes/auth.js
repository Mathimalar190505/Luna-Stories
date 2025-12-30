import express from 'express';
import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const router = express.Router();

router.post('/register', async(req,res)=>{
    try{
        const {name,email,password}=req.body;
        const user = await User.findOne({email:email});
        if(user){
            return res.status(401).json({message:"User already exists"});
        }
        const hashedPassword = await bcrypt.hash(password,10);
        const newUser = new User({
            name,email,password:hashedPassword
        })
        await newUser.save();
        return res.status(201).json({message:"User registered successfully"});

    }
    catch(err){
        console.log(err)
        return res.status(500).json({message:"Server Error"});

    }

})
router.post('/login', async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user = await User.findOne({email:email});
        if(!user){
            return res.status(401).json({message:"User not found"});
        }
        const checkPassword = await bcrypt.compare(password,user.password);
        if(!checkPassword){
            return res.status(401).json({message:"Invalid credentials"});
        }
        const token = jwt.sign({id: user._id},'secretkeyofnoteapp123@#',{expiresIn:"5h"})
       
        return res.status(200)
        .json({
            success:true,
            token,
            user:{name:user.name},
            message:"User logged in successfully"
        });

    }
    catch(err){
        console.log(err)
        return res.status(500).json({message:"Server Error in logging"});

    }

})

export default router;