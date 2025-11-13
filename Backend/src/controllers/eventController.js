import { prisma } from "../config/prismaClient.js";

export const createEvent = async (req, res) => {
  const { title, description, date, location } = req.body;
  if (!title || !date)
    return res.status(400).json({ error: "Missing required fields" });

  try {
    const event = await prisma.event.create({
      data: {
        title,
        description,
        date: new Date(date),
        location,
        createdBy: req.user.id,
      },
    });
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

export const getEvents = async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      include: {
        creator: { select: { id: true, name: true } },
        _count: { select: { rsvps: true } },
      },
      orderBy: { date: "asc" },
    });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

export const getEventById = async (req, res) => {
  const { id } = req.params;
  try {
    const event = await prisma.event.findUnique({
      where: { id: parseInt(id) },
      include: {
        creator: { select: { id: true, name: true } },
        rsvps: {
          include: { user: { select: { id: true, name: true, email: true } } },
        },
      },
    });
    if (!event) return res.status(404).json({ error: "Event not found" });
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
