const mongoose = require('mongoose');
module.exports = mongoose.model('Paper', new mongoose.Schema({ title:String, authors:[String], abstract:String, year:Number, source:String, doi:String, citationCount:Number, keywords:[String], url:String, relevanceScore:Number }, {timestamps:true}));
