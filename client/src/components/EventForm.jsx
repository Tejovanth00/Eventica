import { useEffect, useState } from "react";
import { departments } from "../utils/constants";

const emptyEventData = {
    title: "",
    description: "",
    date: "",
    time: "",
    venue: "",
    isPaid: false,
    registrationFee: "",
    deadline: ""
};

const emptyEligibility = {
    departments: [],
    gender: "all",
    year: [],
    collegeOnly: false,
    maxParticipants: 0
};

const formatDateForInput = (dateValue) => {
    if (!dateValue) return "";

    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return "";

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const createDateObject = (dateValue) => {
    if (!dateValue) return null;

    const [year, month, day] = dateValue.split("-");
    return new Date(Number(year), Number(month) - 1, Number(day));
};

export default function EventForm({ event, onSubmit, submitText }) {
    const [eventData, setEventData] = useState(emptyEventData);
    const [eligibility, setEligibility] = useState(emptyEligibility);
    const inputClass = "w-full rounded-md border-2 border-[#0b4b2d]/20 bg-[#fffaf0] px-3 py-2 text-[#123629] outline-none transition focus:border-[#f44325] focus:ring-2 focus:ring-[#ffc21a]/50";
    const labelClass = "block text-sm font-bold text-[#0b4b2d] mb-1";
    const sectionClass = "rounded-md border-2 border-[#0b4b2d]/20 p-4 space-y-3";
    const optionClass = "flex items-center gap-2 text-sm font-medium text-[#0b4b2d]";

    useEffect(() => {
        if (!event) return;

        setEventData({
            title: event.title || "",
            description: event.description || "",
            date: formatDateForInput(event.date),
            time: event.time || "",
            venue: event.venue || "",
            isPaid: event.isPaid || false,
            registrationFee: event.registrationFee || "",
            deadline: formatDateForInput(event.deadline)
        });

        setEligibility({
            departments: event.eligibility?.departments || [],
            gender: event.eligibility?.gender || "all",
            year: event.eligibility?.year || [],
            collegeOnly: event.eligibility?.collegeOnly || false,
            maxParticipants: event.eligibility?.maxParticipants || 0
        });
    }, [event]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setEventData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const handleEligibilityChange = (e) => {
        const { name, value, type, checked } = e.target;

        setEligibility((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const toggleArrayValue = (field, value) => {
        setEligibility((prev) => ({
            ...prev,
            [field]: prev[field].includes(value)
                ? prev[field].filter((item) => item !== value)
                : [...prev[field], value]
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit({
            ...eventData,
            date: createDateObject(eventData.date),
            deadline: createDateObject(eventData.deadline),
            registrationFee: eventData.isPaid ? Number(eventData.registrationFee) : 0,
            eligibility
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div>
                <label className={labelClass}>Title</label>
                <input
                    type="text"
                    name="title"
                    value={eventData.title}
                    onChange={handleChange}
                    className={inputClass}
                    required
                />
            </div>

            <div>
                <label className={labelClass}>Description</label>
                <textarea
                    name="description"
                    value={eventData.description}
                    onChange={handleChange}
                    rows="4"
                    className={inputClass}
                    required
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label className={labelClass}>Date</label>
                    <input
                        type="date"
                        name="date"
                        value={eventData.date}
                        onChange={handleChange}
                        className={inputClass}
                        required
                    />
                </div>

                <div>
                    <label className={labelClass}>Time</label>
                    <input
                        type="time"
                        name="time"
                        value={eventData.time}
                        onChange={handleChange}
                        className={inputClass}
                        required
                    />
                </div>
            </div>

            <div>
                <label className={labelClass}>Venue</label>
                <input
                    type="text"
                    name="venue"
                    value={eventData.venue}
                    onChange={handleChange}
                    className={inputClass}
                    required
                />
            </div>

            <div className={sectionClass}>
                <h3 className="text-lg font-black text-[#0b4b2d]">Eligibility</h3>

            <div>
                <p className={labelClass}>Departments</p>
                <div className="grid gap-2 sm:grid-cols-2">
                {departments.map((dept) => (
                    <label key={dept} className={optionClass}>
                        <input
                            type="checkbox"
                            checked={eligibility.departments.includes(dept)}
                            onChange={() => toggleArrayValue("departments", dept)}
                            className="accent-[#f44325]"
                        />
                        {dept}
                    </label>
                ))}
                </div>
            </div>

            <div>
                <label className={labelClass}>Gender</label>
                <select
                    name="gender"
                    value={eligibility.gender}
                    onChange={handleEligibilityChange}
                    className={inputClass}
                >
                    <option value="all">All</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
            </div>

            <div>
                <p className={labelClass}>Year</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[1, 2, 3, 4].map((year) => (
                    <label key={year} className={optionClass}>
                        <input
                            type="checkbox"
                            checked={eligibility.year.includes(year)}
                            onChange={() => toggleArrayValue("year", year)}
                            className="accent-[#f44325]"
                        />
                        Year {year}
                    </label>
                ))}
                </div>
            </div>

            <div>
                <label className={optionClass}>
                    <input
                        type="checkbox"
                        name="collegeOnly"
                        checked={eligibility.collegeOnly}
                        onChange={handleEligibilityChange}
                        className="accent-[#f44325]"
                    />
                    College only
                </label>
            </div>

            <div>
                <label className={labelClass}>Max Participants</label>
                <input
                    type="number"
                    name="maxParticipants"
                    min="0"
                    value={eligibility.maxParticipants}
                    className={inputClass}
                    onChange={(e) =>
                        setEligibility((prev) => ({
                            ...prev,
                            maxParticipants: Number(e.target.value)
                        }))
                    }
                />
            </div>
            </div>

            <div className={sectionClass}>
                <h3 className="text-lg font-black text-[#0b4b2d]">Payment</h3>

            <div>
                <label className={optionClass}>
                    <input
                        type="checkbox"
                        name="isPaid"
                        checked={eventData.isPaid}
                        onChange={handleChange}
                        className="accent-[#f44325]"
                    />
                    Paid event
                </label>
            </div>

            {eventData.isPaid && (
                <div>
                    <label className={labelClass}>Registration Fee</label>
                    <input
                        type="number"
                        name="registrationFee"
                        min="0"
                        value={eventData.registrationFee}
                        onChange={handleChange}
                        className={inputClass}
                    />
                </div>
            )}

            <div>
                <label className={labelClass}>Deadline</label>
                <input
                    type="date"
                    name="deadline"
                    value={eventData.deadline}
                    onChange={handleChange}
                    className={inputClass}
                />
            </div>
            </div>

            <button
                type="submit"
                className="w-full rounded-md bg-[#f44325] px-4 py-2 font-bold text-[#fffaf0] transition hover:bg-[#d93418] focus:outline-none focus:ring-2 focus:ring-[#ffc21a]"
            >
                {submitText}
            </button>
        </form>
    );
}
