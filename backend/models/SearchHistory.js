const mongoose = require('mongoose');
module.exports = mongoose.model('SearchHistory', new mongoose.Schema({ userId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true}, query:{type:String,required:true}, filters:Object, papers:[{type:mongoose.Schema.Types.ObjectId,ref:'Paper'}] }, {timestamps:true}));
