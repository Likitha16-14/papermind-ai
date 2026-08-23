const mongoose = require('mongoose');
const schema = new mongoose.Schema({ userId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true}, paper:{type:mongoose.Schema.Types.ObjectId,ref:'Paper',required:true} }, {timestamps:true});
schema.index({userId:1,paper:1},{unique:true});
module.exports = mongoose.model('SavedPaper', schema);
