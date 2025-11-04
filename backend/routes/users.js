var express = require('express');
var router = express.Router();
const {register,login}=require('../controllers/usercontroller');
const authMiddleware = require('../middleware/authMiddleware');
const { addIncome, updateIncome, deleteincome, getincome } = require('../controllers/incomecontroller');
const { addexpense, updateexpense, deleteexpense, getexpense } = require('../controllers/expensecontroller');

router.post('/register',register)
router.post('/login',login)

router.post('/add-income',authMiddleware,addIncome)
router.put('/update-income/:id',authMiddleware,updateIncome)
router.delete('/delete-income/:id',authMiddleware,deleteincome)
router.get('/get-income',authMiddleware,getincome)

router.post('/add-expense',authMiddleware,addexpense)
router.put('/update-expense/:id',authMiddleware,updateexpense)
router.delete('/delete-expense/:id',authMiddleware,deleteexpense)
router.get('/get-expense',authMiddleware,getexpense)

module.exports = router;
