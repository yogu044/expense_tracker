require('dotenv').config()
const expres=require('express')
const admin=require('../models/user')
const jwt=require('jsonwebtoken')
const bcrypt=require('bcrypt')
const path=require('path')

const register= async(req,res)=>{
    try {
        const {name,email,password}=req.body

    if(!name || !email ||!password){
        return res.status(400).json({message:"all fields are required"})

    }
    const exist=await admin.findOne({email})
    if(exist){
        return res.status(400).json({message:"email already exists"})
    }
    const salt=await bcrypt.genSalt(10)
    const hashpass=await bcrypt.hash(password,salt)

    const newUser= new admin({
        name,
        email,
        password:hashpass
    })
    await newUser.save()

    const token=jwt.sign({
        id:newUser._id,email:newUser.email,name:newUser.name},
        process.env.JWT_SECRET,
        {expiresIn:"7d"}
        
    )
    res.cookie('token',token,{
      httpOnly: true,
      secure: false, 
      sameSite: 'Lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,

    })
    res.status(200).json({message:"user created sucessfully"})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
        
    }

}

const login =async(req,res)=>{
    try {
        const {email,password}= req.body

        if(!email || !password){
            return res.status(400).json({message:"All fields are required"})
        }

        const exist=await admin.findOne({email})
        if(!exist){
            return res.status(400).json({message:"Email not present"})

        }
        const pass=await bcrypt.compare(password,exist.password)
        if(!pass){
            return res.status(400).json({message:"Password did not match"})
        }

        const token=jwt.sign(
            {id:exist._id,email:exist.email,name:exist.name},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        )
        res.cookie('token',token,{
            httpOnly:true,
            secure:false,
            sameSite:'Lax',
            maxAge:7 * 24 * 60 * 60 * 1000,
        })
        res.status(200).json({message:"SUCESSFULLY LOGINED",token:token})

        
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
        
    }
}
module.exports={register,login}