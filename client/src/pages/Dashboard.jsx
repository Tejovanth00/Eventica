import { useAuth } from "../context/AuthContext";
import AdminDashboard from "../components/dashboard/AdminDashboard";
import ClubHeadDashboard from "../components/dashboard/ClubHeadDashboard";
import StudentDashboard from "../components/dashboard/StudentDashboard";

export default function Dashboard() {
    const { user } = useAuth();
    if (user?.role === "admin") return <AdminDashboard />;
    if (user?.role === "clubhead") return <ClubHeadDashboard />;
    return <StudentDashboard />;
}

