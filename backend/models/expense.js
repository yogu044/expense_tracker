const mongoose=require('mongoose')

const schema=new mongoose.Schema({
    userid:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    title:{
        type:String,
        required:true,
        trim:true,
        maxLength:50

    },
    amount:{
        type:Number,
        required:true,
        trim:true

    },
    type:{
        type:String,
        default:'expense'

    },
    date:{
        type:Date,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    }
},{timestamps:true})

const model=mongoose.model("expense",schema)

module.exports=model