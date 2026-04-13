
import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

const router = express.Router();

router.post("/register", async (req,res)=>{
  const user = await User.create(req.body);
  res.json(user);
});

router.post("/login", async (req,res)=>{
  const {email,password} = req.body;
  const user = await User.findOne({email});
  const match = await bcrypt.compare(password, user.password);
  if(!match) return res.status(400).send("Invalid");

  const token = jwt.sign({id:user._id}, process.env.JWT_SECRET);
  res.json({token});
});

export default router;
