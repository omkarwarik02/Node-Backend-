const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { Body } = require("express-validator");
const config = require("../config/index");
const User = require("../models/user");
const AppError = require("../utils/AppError");
const asyncHandler = require("../middlewares/asynchandler");
const { sendTokenResponse } = require("../utils/TokenUtils");

//post register

//validation rules-defined

const registerRules = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2 })
    .withMessage("Name must be at least 2 characters"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("please enter a valid email")
    .normalizeEmail(),

  body("password")
    .notEmpty()
    .withMessage("Password must be at least 6 charfacters")
    .matches(/\d/)
    .withMessage("Password must contain at least one number"),

  body("confirmPassword")
    .notEmpty()
    .withMessage("Please confirm your password")
    .custom((value, { req }) => {
      // Custom validator: confirmPassword must match password
      if (value !== req.body.password) {
        throw new Error("Passwords do not match");
      }
      return true;
    }),
];

//register handler function
const registerHandler = asyncHandler(async(req,res,next)=>{
    const {name,email,password} = req.body;

    //check email is already exist

    const existingUser = await User.findOne({email});
    if(existingUser) {
        throw new AppError("Email is already registered.Please log in.",409);
    }

    const user = await User.create({name,email,password});


    sendTokenResponse(res,user,201,"Account created successfully");
});

const register = [...registerRules,validate,registerHandler];
