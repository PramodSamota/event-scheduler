import { prisma } from "../config/prismaClient.js";

export const joinEvent = async (req, res) => {
  const { eventId } = req.params;
  try {
    await prisma.rsvp.create({
      data: {
        eventId: parseInt(eventId),
        userId: req.user.id,
      },
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Server error or already joined" });
  }
};

export const leaveEvent = async (req, res) => {
  const { eventId } = req.params;
  try {
    await prisma.rsvp.deleteMany({
      where: { eventId: parseInt(eventId), userId: req.user.id },
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
