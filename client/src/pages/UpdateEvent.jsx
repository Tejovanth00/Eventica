import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import EventForm from "../components/EventForm";
import api from "../services/api";

export default function UpdateEvent() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);

    useEffect(() => {
        const fetchEvent = async () => {
            const res = await api.get(`/events/${id}`);
            setEvent(res.data);
        };

        fetchEvent();
    }, [id]);

    const handleUpdate = async (data) => {
        await api.put(`/events/${id}`, data);
        navigate("/dashboard");
    };

    if (!event) {
        return (
            <div className="min-h-screen bg-[#efe9dc] px-4 py-10 text-center font-bold text-[#0b4b2d]">
                Loading...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#efe9dc] px-4 py-10">
            <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-lg border-2 border-[#0b4b2d] bg-[#fffaf0] shadow-[8px_8px_0_#ffc21a]">
                <div className="h-3 bg-[#4bb4bd]" />
                <div className="p-6 sm:p-8">
                    <div className="mb-6 text-center">
                        <p className="text-sm font-bold uppercase tracking-widest text-[#159447]">Event settings</p>
                        <h1 className="text-3xl font-black text-[#0b4b2d]">Update Event</h1>
                    </div>
                    <EventForm
                        event={event}
                        onSubmit={handleUpdate}
                        submitText="Update Event"
                    />
                </div>
            </div>
        </div>
    );
}
