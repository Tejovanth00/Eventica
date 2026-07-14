import ProtectedRoute from "./ProtectedRoute"
import { Routes, Route,Navigate} from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Events from "../pages/Events";
import EventDetail from "../pages/EventDetail";
import Dashboard from "../pages/Dashboard";
import CreateEvent from "../pages/CreateEvent";
import UpdateEvent from "../pages/UpdateEvent";
import Participants from "../pages/Participants";

function AppRoute() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/events"
        element={
            <Events />
        }
      />
      <Route
        path="/events/:id"
        element={
            <EventDetail />
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/create"
        element={
          <ProtectedRoute role="clubhead">
            <CreateEvent />
          </ProtectedRoute>
        }
      />
      <Route path="/update/:id" element={
        <ProtectedRoute role="clubhead">
            <UpdateEvent />
        </ProtectedRoute>
      } />
      <Route path="/participants/:eventId" element={
      <ProtectedRoute role="clubhead">
        <Participants />
      </ProtectedRoute>
    } />
      <Route path="/" element={<Navigate to="/events" />} />
      <Route path="*" element={<Navigate to="/events" />} />
    </Routes>
  );
}

export default AppRoute
