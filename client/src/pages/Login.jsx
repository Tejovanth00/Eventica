import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            console.log("Attempting to login with email:", email);
            const response = await api.post("/auth/login", { email, password });
            if(response.status === 200) { 
                login({ token: response.data.token, user: response.data.user });
                navigate("/dashboard");
            }
            console.log(response.data);
        }
        catch (error) {
            console.error(error);
            if (error.response && error.response.data && error.response.data.message) {
                setError(error.response.data.message);
            }
            else {
                setError("An error occurred. Please try again.");
            }
        }
    };

    const handleRegisterRedirect = () => {
        navigate("/register");
    };

    const inputClass = "w-full rounded-md border-2 border-[#0b4b2d]/20 bg-[#fffaf0] px-3 py-2 text-[#123629] outline-none transition placeholder:text-[#6f7f70] focus:border-[#f44325] focus:ring-2 focus:ring-[#ffc21a]/50";

    return (
        <div className="min-h-screen bg-[#efe9dc] px-4 py-12 flex items-center justify-center">
            <div className="w-full max-w-md overflow-hidden rounded-lg border-2 border-[#0b4b2d] bg-[#fffaf0] shadow-[8px_8px_0_#ffc21a]">
                <div className="h-3 bg-[#f44325]" />
                <div className="p-8">
                <div className="mb-6 text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#159447]">Eventica</p>
                    <h2 className="text-3xl font-black text-[#0b4b2d]">Login</h2>
                </div>
                <form onSubmit={submitHandler} className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-[#0b4b2d] mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-[#0b4b2d] mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className={inputClass}
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full rounded-md bg-[#f44325] px-4 py-2 font-bold text-[#fffaf0] transition hover:bg-[#d93418] focus:outline-none focus:ring-2 focus:ring-[#ffc21a]"
                    >
                        Login
                    </button>
                </form>
                {error && <p className="mt-4 text-center text-sm text-[#f44325]">{error}</p>}
                <p className="mt-5 text-center text-sm text-[#0b4b2d]">
                    Don't have an account?{" "}
                    <button
                        type="button"
                        onClick={handleRegisterRedirect}
                        className="font-bold text-[#159447] hover:text-[#0b4b2d] hover:underline"
                    >
                        Register here
                    </button>
                </p>
                </div>
            </div>
        </div>
    );
}
