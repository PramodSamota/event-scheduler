import { Link } from "react-router-dom";
import { useAuth } from "../store/auth";
import { Button } from "./ui/button";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="w-full border-b bg-white dark:bg-black">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">
          Event Scheduler
        </Link>

        {/* RIGHT SIDE */}
        <div className="flex gap-4 items-center">
          {/* If user is logged in */}
          {user ? (
            <>
              <Link to="/events">
                <Button variant="ghost">Events</Button>
              </Link>

              <Link to="/dashboard">
                <Button variant="ghost">Dashboard</Button>
              </Link>

              <Link to="/profile">
                <Button variant="outline">Profile</Button>
              </Link>

              <Button variant="destructive" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              {/* If NOT logged in */}
              <Link to="/login">
                <Button>Login</Button>
              </Link>

              <Link to="/signup">
                <Button variant="outline">Signup</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
