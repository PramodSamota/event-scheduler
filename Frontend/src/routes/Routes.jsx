// src/routes/Routes.jsx

import { Routes, Route } from "react-router-dom";

// Pages
import Home from "../pages/Home";
import EventsList from "../pages/EventsList";
import EventDetails from "../pages/EventDetails";
import CreateEvent from "../pages/CreateEvent";
import EditEvent from "../pages/EditEvent";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";

// Protected Routes
import PrivateRoute from "../components/PrivateRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/events" element={<EventsList />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected Pages */}
      <Route
        path="/events/:id"
        element={
          <PrivateRoute>
            <EventDetails />
          </PrivateRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/create"
        element={
          <PrivateRoute>
            <CreateEvent />
          </PrivateRoute>
        }
      />

      <Route
        path="/events/:id/edit"
        element={
          <PrivateRoute>
            <EditEvent />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}
