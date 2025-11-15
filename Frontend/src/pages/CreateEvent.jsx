import { useState } from "react";
import { useEvents } from "../store/events";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Card } from "../components/ui/card";
import { useNavigate } from "react-router-dom";
import { useToast } from "../hooks/useToast";

export default function CreateEvent() {
  const nav = useNavigate();
  const toast = useToast();
  const { createEvent } = useEvents();

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "", // expects value from datetime-local input (ISO-like)
    location: "",
  });
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.date) {
      toast.error("Validation", "Title and Date are required");
      return;
    }

    setSaving(true);
    try {
      // ensure date is ISO string if needed on backend; backend should accept ISO
      const payload = { ...form, date: new Date(form.date).toISOString() };
      await createEvent(payload);
      toast.success("Created", "Event created successfully");

      nav(`/events`);
    } catch (err) {
      toast.error(
        "Error",
        err?.response?.data?.error || "Could not create event"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-12">
      <Card>
        <h2 className="text-xl font-semibold mb-4">Create Event</h2>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <Label>Title</Label>
            <Input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Event title"
            />
          </div>

          <div>
            <Label>Description</Label>
            <Textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Short description"
            />
          </div>

          <div>
            <Label>Date & time</Label>
            <Input
              type="datetime-local"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>

          <div>
            <Label>Location</Label>
            <Input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Venue or address"
            />
          </div>

          <Button type="submit" className="w-full" disabled={saving}>
            {saving ? "Saving..." : "Save Event"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
