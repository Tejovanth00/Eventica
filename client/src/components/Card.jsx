import {Link } from "react-router-dom";
export default function Card({ event }) {
    return (
        <div className="bg-white shadow-md rounded-lg p-4">
            <h3 className="text-lg font-bold">{event.title}</h3>
            <p className="text-gray-600">Date: {new Date(event.date).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            })}</p>
            <p className="text-gray-600">Time: {event.time}</p>
            <p className="text-gray-600">Venue: {event.venue}</p>
            {event.isPaid && <p className="text-gray-600">Registration Fee: ${event.registrationFee}</p>}
            {event.deadline && (
            <p>Deadline: {new Date(event.deadline).toLocaleDateString('en-IN', {
                day: 'numeric', month: 'long', year: 'numeric'
            })}</p>
            )}
            <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                <Link to={`/events/${event._id}`}>View Details</Link>
            </button>
        </div>
    );
}