import { useEffect } from "react";
import { useEvents } from "../store/events";
import { useAuth } from "../store/auth";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";

export default function Dashboard() {
  const { user } = useAuth();
  const { events, fetchEvents } = useEvents();

  useEffect(() => {
    fetchEvents();
  }, []);

  console.log("user", user.user.id);
  const myEvents = events.filter((ev) => ev.createdBy === user.user?.id);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">My Events</h1>
        <Link to="/create">
          <Button>Create Event</Button>
        </Link>
      </div>

      {myEvents.length === 0 ? (
        <p className="text-gray-600">You haven’t created any events yet.</p>
      ) : (
        <ul className="space-y-4">
          {myEvents.map((ev) => (
            <li key={ev.id} className="border p-4 rounded-lg">
              <Link
                to={`/events/${ev.id}`}
                className="text-xl font-semibold hover:underline"
              >
                {ev.title}
              </Link>
              <p className="text-gray-600">
                {new Date(ev.date).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
