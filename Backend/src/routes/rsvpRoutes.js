import express from "express";
import { auth } from "../middleware/auth.js";
import { joinEvent, leaveEvent } from "../controllers/rsvpController.js";
const router = express.Router();

router.post("/:eventId/join", auth, joinEvent);
router.post("/:eventId/leave", auth, leaveEvent);

export default router;
