import { Link } from "react-router-dom";

export default function Card({ event, children }) {
    return (
        <div className="rounded-lg border-2 border-[#0b4b2d]/20 bg-[#fffaf0] p-5 shadow-[5px_5px_0_#ffc21a]">
            <h3 className="text-xl font-black text-[#0b4b2d]">{event.title}</h3>
            <div className="mt-3 space-y-1 text-sm text-[#123629]">
                <p>
                    Date: {new Date(event.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                    })}
                </p>
                <p>Time: {event.time}</p>
                <p>Venue: {event.venue}</p>
                {event.isPaid && <p>Registration Fee: Rs. {event.registrationFee}</p>}
                {event.deadline && (
                    <p>
                        Deadline: {new Date(event.deadline).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "long",
                            year: "numeric"
                        })}
                    </p>
                )}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
                <Link
                    to={`/events/${event._id}`}
                    className="rounded-md bg-[#f44325] px-4 py-2 text-sm font-bold text-[#fffaf0] transition hover:bg-[#d93418]"
                >
                    View Details
                </Link>
                {children}
            </div>
        </div>
    );
}
