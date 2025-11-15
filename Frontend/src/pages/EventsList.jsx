import { useEffect, useState } from "react";
import { api } from "../lib/axios";
import { Link } from "react-router-dom";

export default function EventsList() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    api.get("/events").then((res) => setEvents(res.data));
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Events</h1>

      <ul className="space-y-4">
        {events.map((ev) => (
          <li key={ev.id} className="border p-4 rounded-lg">
            <Link to={`/events/${ev.id}`} className="text-xl font-semibold">
              {ev.title}
            </Link>
            <p>{new Date(ev.date).toLocaleString()}</p>
            <p>
              {ev.creator?.name} • {ev._count?.rsvps} attendees
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
