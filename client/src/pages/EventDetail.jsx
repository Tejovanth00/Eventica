import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import LoadingState from "../components/LoadingState";

export default function EventDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [event, setEvent] = useState(null);
    const [registrationCount, setRegistrationCount] = useState(0);
    const [clubHead, setClubHead] = useState({ name: "", email: "", department: "" });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [buttonDisabled, setButtonDisabled] = useState(false);

    useEffect(() => {
        const fetchEventData = async () => {
            try {
                const [eventResponse, countResponse] = await Promise.all([
                    api.get(`/events/${id}`),
                    api.get(`/register/${id}`)
                ]);

                setEvent(eventResponse.data);
                setRegistrationCount(countResponse.data.count);
                setClubHead({
                    name: countResponse.data.headName,
                    email: countResponse.data.headEmail,
                    department: countResponse.data.headDepartment
                });
            } catch (error) {
                setError(error.response?.data?.message || "An error occurred while fetching event details.");
            } finally {
                setLoading(false);
            }
        };

        fetchEventData();
    }, [id]);

    const handleRegister = async () => {
        setButtonDisabled(true);
        try {
            await api.post("/register/", { event: id });
            navigate("/dashboard");
        } catch (error) {
            setError(error.response?.data?.message || "An error occurred while registering.");
        } finally {
            setButtonDisabled(false);
        }
    };

    if (loading) {
        return <LoadingState message="Loading event..." />;
    }

    if (error && !event) {
        return <div className="min-h-screen bg-[#efe9dc] px-4 py-10 text-center font-bold text-[#f44325]">{error}</div>;
    }

    const maxParticipants = event?.eligibility?.maxParticipants || 0;
    const availableSpots = maxParticipants - registrationCount;
    const isFull = maxParticipants > 0 && availableSpots <= 0;

    return (
        <div className="min-h-screen bg-[#efe9dc] px-4 py-10">
            <div className="mx-auto max-w-3xl rounded-lg border-2 border-[#0b4b2d] bg-[#fffaf0] p-6 shadow-[8px_8px_0_#ffc21a] sm:p-8">
                <p className="text-sm font-bold uppercase tracking-widest text-[#f44325]">Eventica</p>
                <h1 className="mt-1 text-3xl font-black text-[#0b4b2d]">{event.title}</h1>

                <div className="mt-4 rounded-md border-2 border-[#0b4b2d]/20 p-4 text-sm text-[#123629]">
                    <p className="font-bold text-[#0b4b2d]">Posted by: {clubHead.name}</p>
                    <p>Contact: {clubHead.email}</p>
                    <p>Department: {clubHead.department}</p>
                </div>

                <div className="mt-5 space-y-2 text-[#123629]">
                    <h2 className="text-xl font-black text-[#0b4b2d]">Event Details</h2>
                    <p>{event.description}</p>
                    <p>Date: {new Date(event.date).toLocaleDateString("en-IN")}</p>
                    <p>Time: {event.time}</p>
                    <p>Venue: {event.venue}</p>
                    {event.isPaid && <p>Registration Fee: Rs. {Number(event.registrationFee).toFixed(2)}</p>}
                    {event.deadline && <p>Deadline: {new Date(event.deadline).toLocaleDateString("en-IN")}</p>}
                </div>

                <div className="mt-5 rounded-md border-2 border-[#0b4b2d]/20 p-4 text-sm text-[#123629]">
                    <h3 className="mb-2 font-black text-[#0b4b2d]">Eligibility</h3>
                    <p>College Only: {event.eligibility?.collegeOnly ? "Yes" : "No"}</p>
                    <p>Departments: {event.eligibility?.departments?.length ? event.eligibility.departments.join(", ") : "All"}</p>
                    <p>Education Levels: {event.eligibility?.educationLevels?.length ? event.eligibility.educationLevels.join(", ") : "All"}</p>
                    <p>Year: {event.eligibility?.year?.length ? event.eligibility.year.join(", ") : "All"}</p>
                    <p>Gender: {event.eligibility?.gender || "all"}</p>
                </div>

                {isFull && <p className="mt-4 font-bold text-[#dc2717]">This event is full. Registration is closed.</p>}
                {maxParticipants > 0 && <p className="mt-4 text-[#123629]">Available Spots: {Math.max(availableSpots, 0)}</p>}
                {error && <p className="mt-4 font-bold text-[#dc2717]">Error: {error}</p>}

                {!user && <p className="mt-4 font-bold text-[#dc2717]">Please log in to register for this event.</p>}
                {user && user.role === "student" &&  !isFull && (
                    <button
                        onClick={handleRegister}
                        disabled={buttonDisabled}
                        className={`mt-5 rounded-md bg-[#f44325] px-4 py-2 font-bold text-[#fffaf0] transition ${buttonDisabled ? "cursor-not-allowed opacity-50" : "hover:bg-[#d93418]"}`}
                    >
                        {buttonDisabled ? "Registering..." : "Register for Event"}
                    </button>
                )}
            </div>
        </div>
    );
}
