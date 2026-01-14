import { useState } from "react";

const API_URL = "http://localhost:8080/api/auth/login";

const useLogin = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const login = async (credentials) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(credentials),
            });

            if (!response.ok) {
                throw new Error("Nieudane logowanie (sprawdź dane)");
            }

            const data = await response.json();
            return data; // Sukces: zwracamy dane
        } catch (err) {
            console.error(err);
            setError(err.message);
            return null; // Błąd: zwracamy null
        } finally {
            setIsLoading(false);
        }
    };

    return { login, isLoading, error };
};

export default useLogin;
