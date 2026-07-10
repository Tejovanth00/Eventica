import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import {departments, colleges} from "../utils/constants";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [name, setName] = useState("");
    const [department, setDepartment] = useState("");
    const [educationLevel, setEducationLevel] = useState("");
    const [year, setYear] = useState("");
    const [gender, setGender] = useState("");
    const [rollno, setRollno] = useState("");
    const [college, setCollege] = useState("");
    const [error, setError] = useState(null);
    const [buttonDisabled, setButtonDisabled] = useState(false);
    const navigate = useNavigate();

    const inputClass = "w-full rounded-md border-2 border-[#0b4b2d]/20 bg-[#fffaf0] px-3 py-2 text-[#123629] outline-none transition placeholder:text-[#6f7f70] focus:border-[#f44325] focus:ring-2 focus:ring-[#ffc21a]/50";
    const labelClass = "block text-sm font-bold text-[#0b4b2d] mb-1";

    const submitHandler = async (e) => {
         e.preventDefault();
        if(password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }
        setButtonDisabled(true);
        try {
            const response = await api.post("/auth/register", { name, email, password, department, educationLevel, year, gender, rollno, college });
            if(response.status === 201) {
                navigate("/login");
            }
            console.log(response.data);
        } catch (error) {
            console.error("Error registering user:", error);
            if(error.response && error.response.data && error.response.data.message) {
                setError(error.response.data.message);
            } else {
                setError("An error occurred. Please try again.");
            }
        }
        finally {
            setButtonDisabled(false);
        }
    };

    const handleLoginRedirect = () => {
        navigate("/login");
    };

    const yearOptions = educationLevel === "postgraduate" ? [1, 2] : [1, 2, 3, 4];

    return (
        <div className="min-h-screen bg-[#efe9dc] px-4 py-12 flex items-center justify-center">
            <div className="w-full max-w-2xl overflow-hidden rounded-lg border-2 border-[#0b4b2d] bg-[#fffaf0] shadow-[8px_8px_0_#ffc21a]">
                <div className="h-3 bg-[#4bb4bd]" />
                <div className="p-8">
                <div className="mb-6 text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#f44325]">Join the events circle</p>
                    <h2 className="text-3xl font-black text-[#0b4b2d]">Register</h2>
                </div>
                <form onSubmit={submitHandler} className="space-y-4">
                    <div>
                        <label className={labelClass}>Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className={inputClass}
                            required
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={inputClass}
                            required
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={inputClass}
                            required
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Confirm Password</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className={inputClass}
                            required
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Department</label>
                        <select
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                            className={inputClass}
                        >
                            <option value="">Select department</option>
                            {departments.map((departmentName) => (
                                <option key={departmentName} value={departmentName}>
                                    {departmentName}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Programme Level</label>
                        <select
                            value={educationLevel}
                            onChange={(e) => {
                                setEducationLevel(e.target.value);
                                setYear("");
                            }}
                            className={inputClass}
                            required
                        >
                            <option value="">Select programme level</option>
                            <option value="undergraduate">Undergraduate</option>
                            <option value="postgraduate">Postgraduate</option>
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Year</label>
                        <select
                            value={year}
                            onChange={(e) => setYear(e.target.value)}
                            className={inputClass}
                            required
                        >
                            <option value="">Select year</option>
                            {yearOptions.map((yearOption) => (
                                <option key={yearOption} value={yearOption}>
                                    {yearOption}
                                    {yearOption === 1 ? "st" : yearOption === 2 ? "nd" : yearOption === 3 ? "rd" : "th"} Year
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <span className={labelClass}>Gender</span>
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { label: "Male", value: "male" },
                                { label: "Female", value: "female" },
                            ].map((genderOption) => (
                                <label
                                    key={genderOption.value}
                                    className={`flex cursor-pointer items-center justify-center rounded-md border-2 px-3 py-2 text-sm font-bold transition ${
                                        gender === genderOption.value
                                            ? "border-[#f44325] bg-[#ffc21a] text-[#0b4b2d]"
                                            : "border-[#0b4b2d]/20 bg-[#fffaf0] text-[#0b4b2d] hover:border-[#159447]"
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name="gender"
                                        value={genderOption.value}
                                        checked={gender === genderOption.value}
                                        onChange={(e) => setGender(e.target.value)}
                                        className="sr-only"
                                        required
                                    />
                                    {genderOption.label}
                                </label>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className={labelClass}>Roll No</label>
                        <input
                            type="text"
                            value={rollno}
                            onChange={(e) => setRollno(e.target.value)}
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label className={labelClass}>College</label>
                        <input
                            type="text"
                            list="college-options"
                            value={college}
                            onChange={(e) => setCollege(e.target.value)}
                            className={inputClass}
                            placeholder="Search or type your college"
                        />
                        <datalist id="college-options">
                            {colleges.map((collegeName) => (
                                <option key={collegeName} value={collegeName} />
                            ))}
                        </datalist>
                    </div>
                        <button
                        type="submit"
                        disabled={buttonDisabled} 
                        className="w-full rounded-md bg-[#f44325] px-4 py-2 font-bold text-[#fffaf0] transition hover:bg-[#d93418] focus:outline-none focus:ring-2 focus:ring-[#ffc21a]"
                    >
                        Register
                    </button>
                </form>
                {error && <p className="mt-4 text-center text-sm text-[#f44325]">{error}</p>}
                <p className="mt-5 text-center text-sm text-[#0b4b2d]">
                    Already have an account?{" "}
                    <button
                        type="button"
                        onClick={handleLoginRedirect}
                        className="font-bold text-[#159447] hover:text-[#0b4b2d] hover:underline"
                    >
                        Login here
                    </button>
                </p>
                </div>
            </div>
        </div>
    );
}
