import express from "express";
import {
  loginUser,
  registerUser,
  getAllUsers,
  getUserById,
  me,
  logout,
} from "../controllers/userController.js";
import { auth } from "../middleware/auth.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.get("/allUsers", auth, getAllUsers);
userRouter.get("/user/:id", getUserById);
userRouter.get("/me", auth, me);
userRouter.post("/logout", auth, logout);

export default userRouter;
