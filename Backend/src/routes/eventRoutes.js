import express from "express";
import { auth } from "../middleware/auth.js";
import {
  createEvent,
  getEvents,
  getEventById,
} from "../controllers/eventController.js";
const router = express.Router();

router.get("/", getEvents);
router.get("/:id", getEventById);
router.post("/create", auth, createEvent);

export default router;
