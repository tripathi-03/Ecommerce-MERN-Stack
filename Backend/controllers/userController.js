import mongoose from "mongoose";
import JWT from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../models/userModel.js";
import Order from "../models/orderModel.js";
import Product from "../models/productModel.js";
import cookieParser from "cookie-parser";
import { passwordHash, comparePassword } from "../helper/userauth.js";
import { requireSignIn } from "../middlewares/userAuth.js";

// REGISTER USER
export const registerUser = async (req, res) => {
  try {
    //  console.log("working on home page")
    //  console.log(req.body)
    const { name, email, password, phone, address, answer } = req.body;

    if (!name) {
      return res.send({ message: "Name is required" });
    }

    if (!email) {
      return res.send({ message: "Email is required" });
    }

    if (!password) {
      return res.send({ message: "Password is required" });
    }

    if (!phone) {
      return res.send({ message: "Phone is required" });
    }
    if (!answer) {
      return res.send({ message: "Answer is required" });
    }
    if (!address) {
      return res.send({ message: "Address is required" });
    }
    let user = await User.findOne({ email });
    if (user) {
      return res.send({
        success: false,
        message: "User already Registered",
      });
    }

    const hashedpassword = await passwordHash(password);

    user = await User.create({
      name,
      email,
      password: hashedpassword,
      phone,
      address,
      answer,
    });

    // const tokens = await JWT.sign(
    //   { _id: user._id, email: email },
    //   process.env.JWT_SECRET_TOKEN
    // );

    // user.token = tokens;
    // await user.save();

    res.status(201).json({
      success: true,
      message: "User Registered Successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Registration Failed",
      error: error.message,
    });
  }
};

// LOGIN USER

export const loginUser = async (req, res) => {
  try {
    // console.log("on Login Page")
    const { email, password } = req.body;

    if (!email) {
      return res.send({ message: "Email is required" });
    }

    if (!password) {
      return res.send({ message: "Password is required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({
        success: false,
        message: "User Not found",
      });
    }

    const passcheck = await comparePassword(password, user.password);

    if (!passcheck) {
      return res.json({
        success: false,
        message: "Incorrect Email or Password",
      });
    }

    // const token = user.token;
    // const { token } = req.cookies;

    const token = await JWT.sign(
      { _id: user._id, email: user.email },
      process.env.JWT_SECRET_TOKEN,
      {
        expiresIn: "7d",
      }
    );

    res.status(201).json({
      success: true,
      message: "Login Successfull",
      user,
      token,
    });
  } catch (error) {
    console.log(error);
    res.status(501).json({
      success: false,
      message: "Login Unsuccessfull",
      error: error.message,
    });
  }
};

//forget password

export const forgetPassword = async (req, res) => {
  try {
    const { email, answer, newPassword } = req.body;

    if (!email) {
      return res.json({
        message: "email is required",
      });
    }

    if (!answer) {
      return res.json({
        message: "answer is required",
      });
    }
    if (!newPassword) {
      return res.json({
        message: "password is required",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "No user found",
      });
    }
    if (answer == user.answer) {
      const hashed = await passwordHash(newPassword);
      await User.findByIdAndUpdate(user._id, { password: hashed });
      res.status(200).json({
        success: true,
        message: "Password Updated Successfully",
      });
    } else {
      return res.status(401).json({
        success: false,
        message: "Incorrect email or answer",
      });
    }
  } catch (error) {
    console.log(error);
    return res.json({
      success: false,
      message: " Something went wrong",
      error,
    });
  }
};

//update profile
export const updateProfileController = async (req, res) => {
  try {
    const { name, email, password, address, phone } = req.body;
    const user = await User.findById(req.user._id);
    //password
    if (password && password.length < 6) {
      return res.json({
        success: false,
        error: "Passsword is required and should be minimum 6 character long",
      });
    }
    const hashedPassword = password ? await passwordHash(password) : undefined;
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        name: name || user.name,
        password: hashedPassword || user.password,
        phone: phone || user.phone,
        address: address || user.address,
      },
      { new: true }
    );
    res.status(200).send({
      success: true,
      message: "Profile Updated Successfully",
      updatedUser,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      success: false,
      message: "Error While Updating Profile",
      error,
    });
  }
};

//orders
export const getOrdersController = async (req, res) => {
  try {
    const orders = await Order.find({ buyer: req.user._id })
      .populate("products", "-photo")
      .populate("buyer", "name");
    res.json(orders);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error While Getting Orders",
      error,
    });
  }
};
//orders
export const getAllOrdersController = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate("products", "-photo")
      .populate("buyer", "name")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error While Geting Orders",
      error,
    });
  }
};

//order status
export const orderStatusController = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    const orders = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );
    res.json(orders);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error While Updating Order",
      error,
    });
  }
};
