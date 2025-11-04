const express = require('express');
const expense = require('../models/expense');
const mongoose=require('mongoose')

const addexpense = async (req, res) => {
    const userid = req.user?.id;
    const { title, amount, type, date, category, description } = req.body;
    const parseAmount = Number(amount);

    try {
        if (!title || !amount || !type || !date || !category || !description) {
            return res.status(400).json({ message: "All fields are required" });
        }
        if (isNaN(parseAmount) || parseAmount <= 0) {
            return res.status(400).json({ message: "Amount should be a positive number" });
        }

        const newexpense = new expense({
            userid,
            title,
            amount: parseAmount,
            type,
            date,
            category,
            description
        });

        await newexpense.save();
        res.status(200).json({ message: "Expense successfully added" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

const deleteexpense = async (req, res) => {
    const { id } = req.params;
    try {
        const exp = await expense.findByIdAndDelete(id);
        if (!exp) {
            return res.status(404).json({ message: "Expense not found" });
        }
        return res.status(200).json({ message: "Expense successfully deleted" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

const updateexpense = async (req, res) => {
    const { id } = req.params;
    const { title, amount, type, date, category, description } = req.body;
    const parseAmount = Number(amount);

    if (!title || !amount || !type || !date || !category || !description) {
        return res.status(400).json({ message: "All fields are required" });
    }
    if (isNaN(parseAmount) || parseAmount <= 0) {
        return res.status(400).json({ message: "Amount must be a positive number" });
    }

    try {
        const updatedexpense = await expense.findByIdAndUpdate(
            id,
            { title, amount: parseAmount, type, date, category, description },
            { new: true, runValidators: true }
        );

        if (!updatedexpense) {
            return res.status(404).json({ message: "Expense not found" });
        }

        res.status(200).json({
            message: "Expense updated successfully",
            data: updatedexpense
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};

const getexpense = async (req, res) => {
    console.log('GET /users/get-expense called by user:', req.user?.id);

    try {
        const userIdString = req.user?.id;

        if (!userIdString || !mongoose.Types.ObjectId.isValid(userIdString)) {
            return res.status(400).json({ message: "Invalid or missing user ID" });
        }

        const userid =new mongoose.Types.ObjectId(userIdString);
        const expenses = await expense.find({ userid });
         res.set({
            'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0',
            'Surrogate-Control': 'no-store'
        });

        res.status(200).json({ message: "Expenses retrieved successfully", data: expenses });
    } catch (error) {
        console.log(error);
       
        res.status(500).json({ message: "Internal server error" });
    }
};


module.exports = { addexpense, updateexpense, deleteexpense, getexpense };
