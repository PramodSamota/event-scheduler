import bcrypt from "bcryptjs";
import crypto from "crypto";
import prisma from "../config/db.js";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
  // console.log(req.body);
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    // console.log("Data is missing");
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }
    // hash the pass
    const hashedPassword = await bcrypt.hash(password, 10);
    // const verificationToken = crypto.randomBytes(32).toString("hex");

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    // console.log("user", user);
    res.status(201).json({
      success: true,
      user,
      message: "User registered successfully",
    });
    // send mail - TODO
  } catch (error) {
    return res.status(500).json({
      success: false,
      error,
      message: "Registration failed",
    });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }
  console.log(email, password);
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    // console.log(user);
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    // console.log(isMatch);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }
    // console.log("userInLogin", user);
    // console.log("JWT_SECRET", process.env.JWT_SECRET);
    const token = jwt.sign(
      { id: user.id, name: user.name },
      process.env.JWT_SECRET,
      {
        expiresIn: "24h",
      }
    );

    const cookieOptions = {
      httpOnly: true,
    };
    // console.log("token", token);

    res.cookie("token", token, cookieOptions);

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      message: "user logged in successfully",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      error,
      message: "Login failed",
    });
  }
};

export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });
  res.json({ message: "Logged out" });
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error,
      message: "Failed to get users",
    });
  }
};

export const getUserById = async (req, res) => {
  const userId = req.params.id;
  // console.log("userId", userId);
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    // console.log("user", user);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error,
      message: "Failed to get user",
    });
  }
};

export const me = async (req, res) => {
  try {
    const user = req.user;
    // console.log("userINme", user);
    res.status(200).json({ user, message: "User found successfully" });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error,
      message: "Failed to get user",
    });
  }
};
