import { createContext, useContext, useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE_URL;
const PROJECT_ID = import.meta.env.VITE_API_KEY;

const AuthContext = createContext(null);

export function AuthContextProvider({ children }) {
    const [authState, setAuthState] = useState(() => {
        const token = localStorage.getItem("token");
        return {
            user: null,
            status: token ? "pending" : "done",
        };
    });

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) return;

        let cancelled = false;

        async function restoreUser() {
            try {
                const savedUser = localStorage.getItem("user");
                const parsedUser = savedUser ? JSON.parse(savedUser) : null;

                const response = await fetch(`${API_BASE}/api/userProfiles`, {
                    headers: {
                        "Content-Type": "application/json",
                        "novi-education-project-id": PROJECT_ID,
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (cancelled) return;

                if (!response.ok) {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    setAuthState({ user: null, status: "done" });
                    return;
                }

                setAuthState({ user: parsedUser, status: "done" });
            } catch {
                if (!cancelled) {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    setAuthState({ user: null, status: "done" });
                }
            }
        }

        restoreUser();

        return () => {
            cancelled = true;
        };
    }, []);

    async function login(email, password) {
        const response = await fetch(`${API_BASE}/api/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "novi-education-project-id": PROJECT_ID,
            },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            throw new Error("Inloggen mislukt. Controleer je gegevens.");
        }

        const data = await response.json();
        localStorage.setItem("token", data.token);

        const userData = data.user ?? { email };
        localStorage.setItem("user", JSON.stringify(userData));

        setAuthState({
            user: userData,
            status: "done",
        });

        return data;
    }

    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setAuthState({
            user: null,
            status: "done",
        });
    }

    const value = {
        ...authState,
        isLoggedIn: Boolean(authState.user),
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {authState.status === "pending" ? <p>Loading...</p> : children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}