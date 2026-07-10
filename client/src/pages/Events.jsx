import api from "../services/api";
import { useEffect, useState } from "react";
import Card from "../components/Card";
import LoadingState from "../components/LoadingState";

export default function Events() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await api.get("/events");
                setEvents(response.data);
                console.log(response.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    },[]);
    return (
        <div className="min-h-screen bg-[#efe9dc] px-4 py-10">
            <div className="mx-auto max-w-5xl">
                <div className="mb-8 text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#f44325]">Eventica</p>
                    <h1 className="text-3xl font-black text-[#0b4b2d]">Upcoming Events</h1>
                </div>

                {loading && <LoadingState message="Loading events..." />}

                {error && <div className="text-center text-sm font-bold text-[#f44325]">{error}</div>}

                {!loading && !error && (
                    events.length > 0 ? (
                        <div className="grid gap-5 md:grid-cols-2">
                            {events.map((event) => (
                                <Card key={event._id} event={event} />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-lg border-2 border-[#0b4b2d]/20 bg-[#fffaf0] p-6 text-center font-bold text-[#0b4b2d]">
                            No upcoming events yet.
                        </div>
                    )
                )}
            </div>
        </div>
    );
}
