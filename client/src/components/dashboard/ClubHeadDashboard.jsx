import api from "../../services/api";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../Card";
import { useAuth } from "../../context/AuthContext";
import LoadingState from "../LoadingState";

export default function ClubHeadDashboard() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { logout } = useAuth();
    
    useEffect(() => {
        const fetchData = async () => {
            try {
                const myevents = await api.get("/events/my")
                setEvents(myevents.data);
            } catch (error) {
                console.error("Error fetching events:", error);
                setError(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const navigate = useNavigate();

    const cancelEvent = async (eventId) => {
        try {
            await api.put(`/events/${eventId}/cancel`);
            setEvents(events.map(event => event._id === eventId ? { ...event, status: 'cancelled' } : event));
        } catch (error) {
            console.error("Error cancelling event:", error);
            setError(error);
        }
    };

    if (loading) return <LoadingState message="Loading dashboard..." />;
    if (error) return <div className="min-h-screen bg-[#efe9dc] px-4 py-10 text-center font-bold text-[#f44325]">Error: {error.message}</div>;

    return (
        <div className="min-h-screen bg-[#efe9dc] px-4 py-10">
            <div className="mx-auto max-w-5xl">
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-[#f44325]">Club dashboard</p>
                        <h2 className="text-3xl font-black text-[#0b4b2d]">My Events</h2>
                    </div>
                    <button
                        onClick={() => navigate("/create")}
                        className="rounded-md bg-[#f44325] px-4 py-2 font-bold text-[#fffaf0] transition hover:bg-[#d93418]"
                    >
                        Create Event +
                    </button>
                </div>

                {events.length > 0 ? (
                    <div className="grid gap-5 md:grid-cols-2">
                        {events.map((event) => (
                            <Card key={event._id} event={event}>
                                <button
                                    onClick={() => navigate(`/participants/${event._id}`)}
                                    className="rounded-md border-2 border-[#0b4b2d] px-4 py-2 text-sm font-bold text-[#0b4b2d] transition hover:bg-[#ffc21a]"
                                >
                                    View Participants
                                </button>
                                <button
                                    onClick={() => navigate(`/update/${event._id}`)}
                                    className="rounded-md border-2 border-[#0b4b2d] px-4 py-2 text-sm font-bold text-[#0b4b2d] transition hover:bg-[#ffc21a]"
                                >
                                    Update
                                </button>
                                <button
                                    onClick={() => cancelEvent(event._id)}
                                    className="rounded-md border-2 border-[#0b4b2d] px-4 py-2 text-sm font-bold text-[#0b4b2d] transition hover:bg-[#ffc21a]"
                                >
                                    Cancel
                                </button>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-lg border-2 border-[#0b4b2d]/20 bg-[#fffaf0] p-6 text-center font-bold text-[#0b4b2d]">
                        You have not created any events yet.
                    </div>
                )}
            </div>
            <div className="mx-auto mt-8 max-w-5xl">
                <button
                    onClick={() => { logout(); navigate("/login"); }}
                    className="rounded-md border-2 border-[#0b4b2d] px-4 py-2 text-sm font-bold text-[#0b4b2d] transition hover:bg-[#ffc21a]"
                >
                    Logout
                </button>
            </div>
        </div>
    );
}
