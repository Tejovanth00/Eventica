import { useNavigate, useParams } from 'react-router-dom';
import api from "../services/api";
import { useEffect, useState } from "react";
import LoadingState from '../components/LoadingState';

export default function Participants() {
    const { eventId } = useParams();
    const navigate = useNavigate();
    const [participants, setParticipants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cancellingId, setCancellingId] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchParticipants = async () => {
            try {
                const response = await api.get(`/register/event/${eventId}`);
                setParticipants(response.data.registrations);
                setError(null);
            } catch (error) {
                console.error("Error fetching participants:", error);
                setError(error.response?.data?.message || "Failed to fetch participants");
            }
            finally {
                setLoading(false);
            }
        };
        fetchParticipants();
    }, [eventId]);

    const cancelRegister = async (key) => {
        setCancellingId(key);
        try {
            await api.put(`/register/${key}/cancel`);
            setParticipants((prev) => prev.map((participant) => (
                participant._id === key ? { ...participant, status: "cancelled" } : participant
            )));
            setError(null);
        }
        catch (error) {
            setError(error.response?.data?.message || "Failed to cancel");
        }
        finally {
            setCancellingId(null);
        }
    };

    if (loading) return <LoadingState message="Loading participants..." />;

    return (
        <div className="min-h-screen bg-[#efe9dc] px-4 py-10">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-[#f44325]">Club dashboard</p>
                        <h1 className="text-3xl font-black text-[#0b4b2d]">Participants</h1>
                        <p className="mt-2 text-sm font-bold text-[#123629]">
                            {participants.length} {participants.length === 1 ? "registration" : "registrations"} found
                        </p>
                    </div>
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="rounded-md border-2 border-[#0b4b2d] px-4 py-2 text-sm font-bold text-[#0b4b2d] transition hover:bg-[#ffc21a]"
                    >
                        Back to Dashboard
                    </button>
                </div>

                {error && (
                    <div className="mb-5 rounded-lg border-2 border-[#f44325] bg-[#fffaf0] p-4 text-sm font-bold text-[#dc2717]">
                        {error}
                    </div>
                )}

                {participants.length > 0 ? (
                    <div className="overflow-hidden rounded-lg border-2 border-[#0b4b2d] bg-[#fffaf0] shadow-[8px_8px_0_#ffc21a]">
                        <div className="overflow-x-auto">
                            <table className="min-w-full border-collapse text-left text-sm text-[#123629]">
                                <thead className="bg-[#0b4b2d] text-[#fffaf0]">
                                    <tr>
                                        <th className="whitespace-nowrap px-4 py-3 font-black">Name</th>
                                        <th className="whitespace-nowrap px-4 py-3 font-black">Email</th>
                                        <th className="whitespace-nowrap px-4 py-3 font-black">Department</th>
                                        <th className="whitespace-nowrap px-4 py-3 font-black">College</th>
                                        <th className="whitespace-nowrap px-4 py-3 font-black">Education</th>
                                        <th className="whitespace-nowrap px-4 py-3 font-black">Year</th>
                                        <th className="whitespace-nowrap px-4 py-3 font-black">Roll No</th>
                                        <th className="whitespace-nowrap px-4 py-3 font-black">Gender</th>
                                        <th className="whitespace-nowrap px-4 py-3 font-black">Status</th>
                                        <th className="whitespace-nowrap px-4 py-3 font-black">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {participants.map((participant) => {
                                        const user = participant.user || {};
                                        const isCancelled = participant.status === "cancelled";

                                        return (
                                            <tr key={participant._id} className="border-t-2 border-[#0b4b2d]/10">
                                                <td className="whitespace-nowrap px-4 py-3 font-bold text-[#0b4b2d]">{user.name || "-"}</td>
                                                <td className="whitespace-nowrap px-4 py-3">{user.email || "-"}</td>
                                                <td className="whitespace-nowrap px-4 py-3">{user.department || "-"}</td>
                                                <td className="whitespace-nowrap px-4 py-3">{user.college || "-"}</td>
                                                <td className="whitespace-nowrap px-4 py-3">{user.educationLevel || "-"}</td>
                                                <td className="whitespace-nowrap px-4 py-3">{user.year || "-"}</td>
                                                <td className="whitespace-nowrap px-4 py-3">{user.rollno || "-"}</td>
                                                <td className="whitespace-nowrap px-4 py-3">{user.gender || "-"}</td>
                                                <td className="whitespace-nowrap px-4 py-3">
                                                    <span className={`rounded-full px-3 py-1 text-xs font-black uppercase tracking-wide ${isCancelled ? "bg-[#f44325]/10 text-[#dc2717]" : "bg-[#ffc21a]/40 text-[#0b4b2d]"}`}>
                                                        {participant.status}
                                                    </span>
                                                </td>
                                                <td className="whitespace-nowrap px-4 py-3">
                                                    <button
                                                        onClick={() => cancelRegister(participant._id)}
                                                        disabled={isCancelled || cancellingId === participant._id}
                                                        className={`rounded-md border-2 px-3 py-2 text-xs font-bold transition ${isCancelled || cancellingId === participant._id ? "cursor-not-allowed border-[#0b4b2d]/20 text-[#0b4b2d]/40" : "border-[#0b4b2d] text-[#0b4b2d] hover:bg-[#ffc21a]"}`}
                                                    >
                                                        {cancellingId === participant._id ? "Cancelling..." : isCancelled ? "Cancelled" : "Cancel"}
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <div className="rounded-lg border-2 border-[#0b4b2d]/20 bg-[#fffaf0] p-6 text-center font-bold text-[#0b4b2d]">
                        No participants have registered yet.
                    </div>
                )}
            </div>
        </div>
    );
}
