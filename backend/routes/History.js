const express = require("express");
const router = express.Router();
const Income = require("../models/income");
const Expense = require("../models/expense");
const mongoose = require('mongoose');

router.get('/recent/:userid', async (req, res) => {
    try {
        const { userid } = req.params;

        if (!userid || !mongoose.Types.ObjectId.isValid(userid)) {
            return res.status(400).json({ error: 'Invalid or missing userid parameter' });
        }

        const userObjectId = new mongoose.Types.ObjectId(userid);

        const incomeData = await Income.find({ userid: userObjectId });
        const expenseData = await Expense.find({ userid: userObjectId });

        const incomeWithType = incomeData.map(item => ({ ...item.toObject(), type: "income" }));
        const expenseWithType = expenseData.map(item => ({ ...item.toObject(), type: "expense" }));

        const allTransactions = [...incomeWithType, ...expenseWithType].sort(
            (a, b) => new Date(b.date) - new Date(a.date)
        );

        res.json(allTransactions);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
