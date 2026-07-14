import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NavBar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const linkClass = ({ isActive }) => (
        `rounded-md px-3 py-2 text-sm font-bold transition ${
            isActive
                ? "bg-[#ffc21a] text-[#0b4b2d]"
                : "text-[#0b4b2d] hover:bg-[#ffc21a]/60"
        }`
    );

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <header className="sticky top-0 z-50 border-b-2 border-[#0b4b2d] bg-[#fffaf0] shadow-[0_4px_0_#ffc21a]">
            <nav className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <NavLink to="/events" className="group inline-flex w-fit items-center gap-2">
                    <span className="grid h-9 w-9 place-items-center rounded-md bg-[#f44325] text-lg font-black text-[#fffaf0] transition group-hover:bg-[#d93418]">
                        E
                    </span>
                    <span>
                        <span className="block text-lg font-black leading-none text-[#0b4b2d]">Eventica</span>
                        <span className="block text-xs font-bold uppercase tracking-widest text-[#159447]">Events hub</span>
                    </span>
                </NavLink>

                <div className="flex flex-wrap items-center gap-2">
                    <NavLink to="/events" className={linkClass}>
                        Events
                    </NavLink>

                    {user && (
                        <NavLink to="/dashboard" className={linkClass}>
                            Dashboard
                        </NavLink>
                    )}

                    {user?.role === "clubhead" && (
                        <NavLink to="/create" className={linkClass}>
                            Create Event
                        </NavLink>
                    )}

                    {!user && (
                        <>
                            <NavLink to="/login" className={linkClass}>
                                Login
                            </NavLink>
                            <NavLink to="/register" className={linkClass}>
                                Register
                            </NavLink>
                        </>
                    )}

                    {user && (
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="rounded-md bg-[#f44325] px-3 py-2 text-sm font-bold text-[#fffaf0] transition hover:bg-[#d93418]"
                        >
                            Logout
                        </button>
                    )}
                </div>
            </nav>
        </header>
    );
}
