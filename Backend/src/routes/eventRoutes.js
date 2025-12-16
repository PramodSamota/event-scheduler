import express from "express";
import { auth } from "../middleware/auth.js";
import {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} from "../controllers/eventController.js";
const router = express.Router();

router.get("/", getEvents);
router.put("/update/:id", auth, updateEvent);
router.get("/:id", getEventById);
router.post("/create", auth, createEvent);
router.post("/delete/:id", auth, deleteEvent);

export default router;
