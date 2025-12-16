import prisma from "../config/db.js";

export const createEvent = async (req, res) => {
  const { title, description, date, location } = req.body;
  if (!title) return res.status(400).json({ error: "Missing required fields" });
  console.log("title", title);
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
    // console.log("event", event);

    res.status(201).json({ event, message: "Event created successfully" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "error doing envent creation", error: err });
  }
};

// update the event
export const updateEvent = async (req, res) => {
  const { id } = req.params;
  const { title, description, date, location } = req.body;
  if (!title) return res.status(400).json({ error: "Missing required fields" });
  try {
    const event = await prisma.event.update({
      where: { id: parseInt(id) },
      data: {
        title,
        description,
        date: new Date(date),
        location,
      },
    });
    res.status(200).json({ event, message: "Event updated successfully" });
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
    res.status(200).json(events);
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
    res.status(200).json(event);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

//delete the event and also remove the join participant

export const deleteEvent = async (req, res) => {
  const { id } = req.params;
  try {
    const event = await prisma.event.delete({
      where: { id: parseInt(id) },
    });
    res.status(200).json({ event, message: "Event deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
