import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { useAuth } from "../store/auth";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="max-w-3xl mx-auto p-10 text-center space-y-6">
      <h1 className="text-4xl font-bold">Event Scheduler</h1>
      <p className="text-gray-600 text-lg">
        Create, manage, and join events easily with your personal dashboard.
      </p>

      <div className="flex justify-center gap-4 mt-8">
        {/* Browse all events */}
        <Link to="/events">
          <Button>Browse Events</Button>
        </Link>

        {user ? (
          <>
            {/* Create Event */}
            <Link to="/create">
              <Button>Create Event</Button>
            </Link>

            {/* Dashboard */}
            <Link to="/dashboard">
              <Button variant="outline">My Dashboard</Button>
            </Link>
          </>
        ) : (
          <Link to="/login">
            <Button variant="outline">Login to Continue</Button>
          </Link>
        )}
      </div>
    </div>
  );
}
