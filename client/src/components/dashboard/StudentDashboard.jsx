import {useAuth} from "../../context/AuthContext";
import {useEffect, useState} from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import LoadingState from "../LoadingState";

export default function StudentDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await api.get("/register/my");
                setRegistrations(response.data.registrations);
            } catch (error) {
                console.error("Error fetching events:", error);
                setError(error.response?.data?.message || "Something went Wrong");
            }
            finally{
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);
    if (loading) return <LoadingState message="Loading dashboard..." />
    if (error) return <div className="min-h-screen bg-[#efe9dc] px-4 py-10 text-center font-bold text-[#f44325]">{error}</div>
    return (
        <div className="min-h-screen bg-[#efe9dc] px-4 py-10">
            <div className="mx-auto max-w-3xl rounded-lg border-2 border-[#0b4b2d] bg-[#fffaf0] p-8 shadow-[8px_8px_0_#ffc21a]">
                <h1 className="mt-1 text-3xl font-black text-[#0b4b2d]">Student Dashboard</h1>
                <p className="mb-6 text-[#f44325]">Welcome, {user.name}!</p>
                <p className="mb-6 text-[#0b4b2d]">Here are your upcoming events:</p>
                <ul className="space-y-4">
                    {registrations.length > 0 ? (
                        registrations.map((reg) => (
                            <li key={reg._id} className="rounded-md border-2 border-[#0b4b2d]/20 p-4 text-[#123629]">
                            <h2 className="text-lg font-black text-[#0b4b2d]">{reg.event.title}</h2>
                            <p>{new Date(reg.event.date).toLocaleDateString()}</p>
                            <p>{reg.event.venue}</p>
                            <p>Status: {reg.status}</p>
                            {reg.qrcode && <img src={reg.qrcode} alt="QR Code" className="mt-3 h-40 w-40 rounded-md border-2 border-[#0b4b2d]/20" />}
                            </li>
                        ))
                        ) : (
                        <p className="rounded-md border-2 border-[#0b4b2d]/20 p-4 text-center font-bold text-[#0b4b2d]">No registrations yet.</p>
                    )}
                </ul>
            </div>
            <div className="mx-auto mt-8 max-w-3xl">
                <button
                    onClick={()=>{logout(); navigate("/login")}}
                    className="rounded-md border-2 border-[#0b4b2d] px-4 py-2 text-sm font-bold text-[#0b4b2d] transition hover:bg-[#ffc21a]"
                >
                    Logout
                </button>
            </div>
        </div>
    );
}   
