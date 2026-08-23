const mongoose = require('mongoose');
module.exports = mongoose.model('SavedPaper', new mongoose.Schema({ userId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true}, paper:{type:mongoose.Schema.Types.ObjectId,ref:'Paper',required:true} }, {timestamps:true}));
