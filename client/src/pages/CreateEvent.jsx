import EventForm from "../components/EventForm";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function CreateEvent() {
    const navigate = useNavigate();

    const handleCreate = async (data) => {
        await api.post("/events", data);
        navigate("/dashboard");
    };

    return (
        <div className="min-h-screen bg-[#efe9dc] px-4 py-10">
            <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-lg border-2 border-[#0b4b2d] bg-[#fffaf0] shadow-[8px_8px_0_#ffc21a]">
                <div className="h-3 bg-[#159447]" />
                <div className="p-6 sm:p-8">
                    <div className="mb-6 text-center">
                        <p className="text-sm font-bold uppercase tracking-widest text-[#f44325]">Club dashboard</p>
                        <h1 className="text-3xl font-black text-[#0b4b2d]">Create Event</h1>
                    </div>
                    <EventForm
                        onSubmit={handleCreate}
                        submitText="Create Event"
                    />
                </div>
            </div>
        </div>
    );
}
