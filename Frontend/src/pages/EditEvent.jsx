import { useState, useEffect } from "react";
import { useEvents } from "../store/events";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Card } from "../components/ui/card";
import { useNavigate, useParams } from "react-router-dom";
import { useToast } from "../hooks/useToast";

export default function EditEvent() {
  const { id } = useParams();
  const nav = useNavigate();
  const toast = useToast();
  const { getEvent, updateEvent } = useEvents();

  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    getEvent(id).then((ev) => {
      if (!mounted) return;
      // convert backend date to input-friendly format: yyyy-MM-ddTHH:mm
      const dateIso = ev.date ? new Date(ev.date).toISOString() : "";
      const dateLocal = dateIso ? dateIso.slice(0, 16) : "";
      setForm({
        title: ev.title || "",
        description: ev.description || "",
        date: dateLocal,
        location: ev.location || "",
      });
    }).catch(() => {
      toast.error("Error", "Failed to load event");
    });
    return () => { mounted = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!form) return <p className="p-6 text-gray-600">Loading...</p>;

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.date) {
      toast.error("Validation", "Title and Date are required");
      return;
    }
    setSaving(true);
    try {
      const payload = { ...form, date: new Date(form.date).toISOString() };
      const updated = await updateEvent(id, payload);
      toast.success("Updated", "Event updated successfully");
      nav(`/events/${updated.id}`);
    } catch (err) {
      toast.error("Error", err?.response?.data?.error || "Could not update event");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-12">
      <Card>
        <h2 className="text-xl font-semibold mb-4">Edit Event</h2>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <Label>Title</Label>
            <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>

          <div>
            <Label>Description</Label>
            <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>

          <div>
            <Label>Date & time</Label>
            <Input type="datetime-local" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </div>

          <div>
            <Label>Location</Label>
            <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>

          <Button type="submit" className="w-full" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
