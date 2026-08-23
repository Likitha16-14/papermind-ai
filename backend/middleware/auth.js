const jwt = require('jsonwebtoken');
const User = require('../models/User');
module.exports = async (req,res,next)=>{ try { const token=(req.headers.authorization||'').replace('Bearer ',''); if(!token) return res.status(401).json({message:'Authentication required'}); const data=jwt.verify(token,process.env.JWT_SECRET); req.user=await User.findById(data.id).select('-password'); if(!req.user) return res.status(401).json({message:'User not found'}); next(); } catch(e){ res.status(401).json({message:'Invalid or expired token'}); } };
