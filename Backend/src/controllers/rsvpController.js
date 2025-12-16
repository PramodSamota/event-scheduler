import prisma from "../config/db.js";

export const joinEvent = async (req, res) => {
  const { eventId } = req.params;
  try {
    const alreadyJoined = await prisma.rsvp.findFirst({
      where: { eventId: parseInt(eventId), userId: req.user.id },
    });
    if (alreadyJoined) return res.status(400).json({ error: "Already joined" });

    const join = await prisma.rsvp.create({
      data: {
        eventId: parseInt(eventId),
        userId: req.user.id,
      },
    });
    res.status(201).json({ success: true, join });
  } catch (err) {
    res.status(500).json({ error: "Server error or already joined" });
  }
};

export const leaveEvent = async (req, res) => {
  const { eventId } = req.params;
  try {
    const alreadyJoined = await prisma.rsvp.findFirst({
      where: { eventId: parseInt(eventId), userId: req.user.id },
    });
    if (!alreadyJoined) return res.status(400).json({ error: "Not joined" });

    const leave = await prisma.rsvp.deleteMany({
      where: { eventId: parseInt(eventId), userId: req.user.id },
    });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
