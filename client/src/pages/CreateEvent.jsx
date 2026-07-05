import { useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { departments } from "../utils/constants";
import { useNavigate } from "react-router-dom";


export default function CreateEvent() {
    const [eventData, setEventData] = useState({
        title: '',
        description: '',
        date: '',
        time: '',
        venue: '',
        isPaid: false,
        registrationFee: '',
        deadline: ''
    });

    const [eligibility, setEligibility] = useState({
        departments: [],
        gender: 'all',
        year: [],
        collegeOnly: false,
        maxParticipants: 0
        })
    
    const toggleDepartment = (dept) => {
        const current = eligibility.departments;
        if (current.includes(dept)) {
            setEligibility({ ...eligibility, departments: current.filter(d => d !== dept) })
        } else {
            setEligibility({ ...eligibility, departments: [...current, dept] })
        }
    }
    const { user } = useAuth();
    const navigate = useNavigate();

    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEventData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/events', {
                ...eventData,
                eligibility
            });
            setEventData({
                title: '',
                description: '',
                date: '',
                time: '',
                venue: '',
                isPaid: false,
                registrationFee: '',
                deadline: ''
            });
            setEligibility({
                departments: [],
                gender: 'all',
                year: [],
                collegeOnly: false,
                maxParticipants: 0
            });
            navigate('/dashboard');
        } catch (error) {
            console.error('Error creating event:', error);
            setError(error.response?.data?.message || 'An error occurred while creating the event.');
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-[#0b4b2d]">Create Event</h1>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700">Title</label>
                    <input
                        type="text"
                        name="title"
                        value={eventData.title}
                        onChange={handleChange}
                        className="border rounded py-2 px-4"
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Description</label>
                    <textarea
                        name="description"
                        value={eventData.description}
                        onChange={handleChange}
                        className="border rounded py-2 px-4"
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Date</label>
                    <input
                        type="date"
                        name="date"
                        value={eventData.date}
                        onChange={handleChange}
                        className="border rounded py-2 px-4"
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Time</label>
                    <input
                        type="time"
                        name="time"
                        value={eventData.time}
                        onChange={handleChange}
                        className="border rounded py-2 px-4"
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Venue</label>
                    <input
                        type="text"
                        name="venue"
                        value={eventData.venue}
                        onChange={handleChange}
                        className="border rounded py-2 px-4"
                    />
                </div>
                <div className="mb-4 border-2 border-[#0b4b2d]/20 rounded-md p-4 space-y-4">
                <h3 className="font-bold text-[#0b4b2d]">Eligibility</h3>

                <div>
                    <label className="block text-sm font-bold text-[#0b4b2d] mb-2">
                        Departments (leave empty for all)
                    </label>
                    <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-scroll border-2 border-[#0b4b2d]/20 rounded-md p-3">
                    {departments.map((dept) => (
                        <label key={dept} className="flex items-center gap-2 cursor-pointer text-sm text-[#0b4b2d]">
                        <input
                            type="checkbox"
                            checked={eligibility.departments.includes(dept)}
                            onChange={() => toggleDepartment(dept)}
                            className="accent-[#f44325]"
                        />
                        {dept}
                        </label>
                    ))}
                    </div>
                    {eligibility.departments.length > 0 && (
                    <p className="text-xs text-[#159447] mt-1">
                        {eligibility.departments.length} department(s) selected
                    </p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-bold text-[#0b4b2d] mb-2">Gender</label>
                    <div className="flex gap-3">
                    {['all', 'male', 'female'].map((g) => (
                        <label key={g} className={`flex cursor-pointer items-center justify-center rounded-md border-2 px-4 py-2 text-sm font-bold transition capitalize ${
                        eligibility.gender === g
                            ? 'border-[#f44325] bg-[#ffc21a] text-[#0b4b2d]'
                            : 'border-[#0b4b2d]/20 bg-[#fffaf0] text-[#0b4b2d] hover:border-[#159447]'
                        }`}>
                        <input
                            type="radio"
                            name="gender"
                            value={g}
                            checked={eligibility.gender === g}
                            onChange={() => setEligibility(prev => ({ ...prev, gender: g }))}
                            className="sr-only"
                        />
                        {g === 'all' ? 'All' : g.charAt(0).toUpperCase() + g.slice(1)}
                        </label>
                    ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-[#0b4b2d] mb-2">
                    Year (leave empty for all)
                    </label>
                    <div className="flex gap-3">
                    {[1, 2, 3, 4].map((yr) => (
                        <label key={yr} className={`flex cursor-pointer items-center justify-center rounded-md border-2 px-4 py-2 text-sm font-bold transition ${
                        eligibility.year.includes(yr)
                            ? 'border-[#f44325] bg-[#ffc21a] text-[#0b4b2d]'
                            : 'border-[#0b4b2d]/20 bg-[#fffaf0] text-[#0b4b2d] hover:border-[#159447]'
                        }`}>
                        <input
                            type="checkbox"
                            checked={eligibility.year.includes(yr)}
                            onChange={() => setEligibility(prev => ({
                            ...prev,
                            year: prev.year.includes(yr)
                                ? prev.year.filter(y => y !== yr)
                                : [...prev.year, yr]
                            }))}
                            className="sr-only"
                        />
                        Year {yr}
                        </label>
                    ))}
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <label className="text-sm font-bold text-[#0b4b2d]">College Only</label>
                    <input
                    type="checkbox"
                    checked={eligibility.collegeOnly}
                    onChange={() => setEligibility(prev => ({ ...prev, collegeOnly: !prev.collegeOnly }))}
                    className="accent-[#f44325] w-4 h-4"
                    />
                    <span className="text-xs text-[#6f7f70]">Only students from your college can register</span>
                </div>

                <div>
                    <label className="block text-sm font-bold text-[#0b4b2d] mb-1">
                    Max Participants (0 = unlimited)
                    </label>
                    <input
                    type="number"
                    min="0"
                    value={eligibility.maxParticipants}
                    onChange={(e) => setEligibility(prev => ({ ...prev, maxParticipants: Number(e.target.value) }))}
                    className="w-32 rounded-md border-2 border-[#0b4b2d]/20 bg-[#fffaf0] px-3 py-2 text-[#123629]"
                    />
                </div>
                </div>
                <div className="flex items-center gap-3 mb-4">
                <label className="text-sm font-bold text-[#0b4b2d]">Paid Event</label>
                <input
                    type="checkbox"
                    checked={eventData.isPaid}
                    onChange={() => setEventData(prev => ({ ...prev, isPaid: !prev.isPaid }))}
                    className="accent-[#f44325] w-4 h-4"
                />
                </div>

                {eventData.isPaid && (
                <div className="mb-4">
                    <label className="block text-gray-700">Registration Fee</label>
                    <input
                    type="number"
                    name="registrationFee"
                    value={eventData.registrationFee}
                    onChange={handleChange}
                    className="border rounded py-2 px-4"
                    />
                </div>
                )}
                <div className="mb-4">
                    <label className="block text-gray-700">Deadline</label>
                    <input
                        type="date"
                        name="deadline"
                        value={eventData.deadline}
                        onChange={handleChange}
                        className="border rounded py-2 px-4"
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    Create Event
                </button>
            </form>
            {error && <div className="text-red-500 mt-4">{error}</div>}
        </div>
    );
}
