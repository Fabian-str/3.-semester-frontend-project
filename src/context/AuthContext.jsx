import { createContext, useContext, useState } from 'react';
import { login as loginRequest } from '../api/authApi.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const token = localStorage.getItem('token');

        if (!token) {
            return null;
        }

        return {
            username: localStorage.getItem('username'),
            role: localStorage.getItem('role')
        };
    });

    async function login(credentials) {
        const data = await loginRequest(credentials);

        localStorage.setItem('token', data.token);
        localStorage.setItem('username', data.username);
        localStorage.setItem('role', data.role);

        setUser({
            username: data.username,
            role: data.role
        });
    }

    function logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('role');

        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                isAuthenticated: user !== null
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}