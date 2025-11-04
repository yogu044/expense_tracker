const express=require('express')
const income=require('../models/income')

const addIncome=async(req,res)=>{
    const userid=req.user?.id

    const {title,amount,type,date,category,description}=req.body

    const parseAmount=Number(amount)

    try {
        if(!title || !amount || !type || !date || !category || !description){
            return res.status(400).json({message:"all fields are required"})
        }
       if(isNaN(parseAmount) || parseAmount<=0){
        return res.status(400).json({message:"amount should be positive integer"})

       }
       const newIncome=new income({
        userid,
        title,
        amount:parseAmount,
        type,
        date,
        category,
        description
       })

       await newIncome.save()

       res.status(200).json({message:"sucessfully added"})
        
    } catch (error) {
        console.log(error);
         res.status(500).json({ message: "Internal server error" });
        
    }
}

const deleteincome= async(req,res)=>{
    const {id}=req.params
    try {
        const inc =await income.findByIdAndDelete(id)

        if(!inc){
            return res.status(400).json({message:"income not found"})
        }
        return res.status(200).json({message:"income successfully deleted"})

        
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

const updateIncome = async (req, res) => {
    const { id } = req.params;
    const { title, amount, type, date, category, description } = req.body;

   
    if (!title || !amount || !type || !date || !category || !description) {
        return res.status(400).json({ message: "All fields are required" });
    }
    if (amount <= 0) {
        return res.status(400).json({ message: "Amount must be greater than zero" });
    }

    try {
        const updatedIncome = await income.findByIdAndUpdate(
            id,
            { title, amount, type, date, category, description },
            { new: true, runValidators: true } 
        );

        if (!updatedIncome) {
            return res.status(404).json({ message: "Income not found" });
        }

        res.status(200).json({
            message: "Income updated successfully",
            data: updatedIncome
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};


const getincome=async(req,res)=>{
    try {
        const userid=req.user?.id
        const inco=await income.find({userid:userid})

        if(!income){
            res.status(404).json({ message: "income not found" });
        }
        res.set({
            'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0',
            'Surrogate-Control': 'no-store'
        });
        res.status(200).json({message:"retrived",data:inco})
        
    } catch (error) {
        console.log(error);
        
        res.status(500).json({ message: "Internal server error" });
        
    }
}

module.exports={addIncome ,deleteincome, updateIncome,getincome}