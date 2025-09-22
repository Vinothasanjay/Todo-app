const mongoose=require('mongoose');
require('./db')
const TodoSchema=new mongoose.Schema({
    id:{type:Number},
    task:{type:String},
    status:{type:Boolean,default:false},
    date:{ type:Date,default:Date.now}

})
module.exports=mongoose.model("task",TodoSchema);