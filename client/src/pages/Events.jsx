import api from "../services/api";
import { useEffect, useState } from "react";
import Card from "../components/Card";

export default function Events() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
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
    return(<div>
        {loading && <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="w-16 h-16 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
        </div>}
        <div className="text-center my-4">
            <h1 className="text-3xl font-bold text-[#0b4b2d]">Upcoming Events</h1>
        </div>
        {error && <div className="text-red-500 text-center">{error}</div>}
        {error && <div>Error: {error}</div>}
        {!loading && !error && (
            <div>
                {events.map((event) => (
                    <Card key={event._id} event={event} />
                ))}
            </div>
        )}
    </div>

    );
}
