import User from "../models/user.model.js";
import bcryptjs from 'bcryptjs';
import { errorHandler } from "../utils/errors.js";
import jwt from "jsonwebtoken";
export const signup = async (req,res,next)=>{
  const {username,email,password} = req.body;
  const hashedPass = bcryptjs.hashSync(password,10);
  const newUser = new User ({ username,email,password:hashedPass})

  try {

  await newUser.save()
  res.status(201).json('User Created Successfully')
  }
 catch(error){
    next(errorHandler(550,'Something is fucked up in the house'));
  }
}

export const signin = async (req,res,next)=>{
 const {email,password} = req.body
 try {
  const validUser = await User.findOne({email})
  if(!validUser) return next(errorHandler(404,'User not found'));
  const validPassword = bcryptjs.compareSync(password,validUser.password)
  if(!validPassword) return next(errorHandler(401,'Invalid Credentials'));
  const token = jwt.sign({id:validUser._id},process.env.JWT_SECRET)
  const {password:pass,...userInfo} = validUser._doc
  res.cookie('accessToken',token,{httpOnly:true,sameSite:'strict',secure:true}).status(200).json(userInfo);
 }
 catch(error){

 }
}

