import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useEvents } from "../store/events";
import { useAuth } from "../store/auth";
import { Button } from "../components/ui/button";
import { useToast } from "../hooks/useToast";

export default function EventDetails() {
  const { id } = useParams();
  const { getEvent, join, leave, deleteEvent } = useEvents();
  const { user } = useAuth();
  const toast = useToast();
  const nav = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  // console.log("id", id);
  // Load event
  const load = async () => {
    setLoading(true);
    try {
      const data = await getEvent(id);
      setEvent(data);
    } catch (err) {
      toast.error("Error", "Could not load event");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  if (loading) return <p className="p-6 text-gray-600">Loading...</p>;
  if (!event) return <p className="p-6 text-gray-600">Event not found</p>;

  const isCreator = user.user.id === event.createdBy;
  // console.log("user", user.user.id);

  const isAttending = event.rsvps?.some((r) => r.userId === user.user.id);

  const handleJoin = async () => {
    try {
      await join(id);
      toast.success("Joined", "You are now attending this event");
      load();
    } catch (err) {
      toast.error("Error", err?.response?.data?.error || "Could not join");
    }
  };

  const handleLeave = async () => {
    try {
      await leave(id);
      toast.success("Left", "You have left the event");
      load();
    } catch (err) {
      toast.error("Error", err?.response?.data?.error || "Could not leave");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this event?")) return;

    try {
      await deleteEvent(id);
      toast.success("Deleted", "Event removed");
      nav("/events");
    } catch (err) {
      toast.error("Error", err?.response?.data?.error || "Could not delete");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-4">
      <h1 className="text-3xl font-semibold">{event.title}</h1>

      <p className="text-gray-600">{new Date(event.date).toLocaleString()}</p>

      {event.location && (
        <p className="text-gray-700">Location: {event.location}</p>
      )}
      {event.description && (
        <p className="text-gray-700">{event.description}</p>
      )}

      {user && (
        <div className="flex gap-4 mt-4">
          {!isAttending ? (
            <Button onClick={handleJoin}>Join Event</Button>
          ) : (
            <Button variant="outline" onClick={handleLeave}>
              Leave Event
            </Button>
          )}

          {isCreator && (
            <>
              <Link to={`/events/${id}/edit`}>
                <Button>Edit</Button>
              </Link>
              <Button variant="outline" onClick={handleDelete}>
                Delete
              </Button>
            </>
          )}
        </div>
      )}

      <h2 className="text-xl font-semibold mt-6">Attendees</h2>
      <ul className="list-disc ml-6">
        {event.rsvps?.length ? (
          event.rsvps.map((r) => (
            <li key={r.id}>
              {r.user?.name} ({r.user?.email})
            </li>
          ))
        ) : (
          <li className="text-gray-600">No attendees yet</li>
        )}
      </ul>
    </div>
  );
}
