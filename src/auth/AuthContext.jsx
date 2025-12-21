import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const setCookie = (name, value, days = 7) => {
    const expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
};

const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
};

const deleteCookie = (name) => {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const stored = getCookie("user");
        return stored && stored !== "undefined" ? JSON.parse(stored) : null;
    });

    const login = (data) => {
        setCookie("token", data.token);
        const userData = { id: data.userId, role: data.role, email: data.email, passengerId: data.passengerId };
        setCookie("user", JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        deleteCookie("token");
        deleteCookie("user");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
