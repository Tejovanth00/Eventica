import {createContext,useContext,useState} from "react";

export const AuthContext = createContext();

export default function AuthProvider(props) {
    console.log('AuthProvider props:', props);
    const { children } = props || {};
    const [user, setUser] = useState(()=>{
        const userData = localStorage.getItem('user');
        return userData ? JSON.parse(userData) : null;
    });
    const[token, setToken] = useState(localStorage.getItem('token'));

    const login = (userData) => {
        setUser(userData.user);
        setToken(userData.token);
        localStorage.setItem('token', userData.token);
        localStorage.setItem('user', JSON.stringify(userData.user));
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');   
        localStorage.removeItem('user');
        window.location.href = '/login';
    }

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

