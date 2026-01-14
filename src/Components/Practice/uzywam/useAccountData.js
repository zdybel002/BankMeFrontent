// useAccountData.js
import { useState, useEffect } from "react";

/**
 * Hook do pobierania danych konta i rachunków z API.
 * Pobiera ID użytkownika dynamicznie z localStorage.
 * @returns {{ accountData: object | null, isLoading: boolean, error: string | null }}
 */
const useAccountData = () => {
    const [accountData, setAccountData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAccountData = async () => {
            setIsLoading(true);
            setError(null);

            // 1. Pobieramy użytkownika z localStorage
            const storedUser = localStorage.getItem("user");

            // Zabezpieczenie: jeśli nie ma usera, przerywamy
            if (!storedUser) {
                setError(
                    "Brak zalogowanego użytkownika (brak danych w localStorage)"
                );
                setIsLoading(false);
                return;
            }

            try {
                // 2. Parsujemy JSON i wyciągamy ID
                const user = JSON.parse(storedUser);
                const userId = user.accountId; // Tutaj jest Twoje "5"

                if (!userId) {
                    throw new Error("Błąd danych użytkownika: brak accountId");
                }

                // 3. Tworzymy dynamiczny URL
                const dynamicUrl = `http://localhost:8080/accounts/${userId}`;
                console.log("Wysyłanie zapytania do:", dynamicUrl); // Log dla sprawdzenia

                const response = await fetch(dynamicUrl);

                if (!response.ok) {
                    let errorDetails = `Błąd HTTP: ${response.status}`;
                    try {
                        const errorJson = await response.json();
                        if (
                            errorJson &&
                            (errorJson.message || errorJson.error)
                        ) {
                            errorDetails += ` - ${
                                errorJson.message || errorJson.error
                            }`;
                        }
                    } catch (e) {
                        // Ignorowanie błędu parsowania
                    }
                    throw new Error(errorDetails);
                }

                const data = await response.json();
                setAccountData(data);
                console.log("Pobrane dane konta:", data);
            } catch (err) {
                console.error("Błąd pobierania danych konta:", err);
                setError(
                    err.message ||
                        "Wystąpił nieznany błąd podczas ładowania danych."
                );
            } finally {
                setIsLoading(false);
            }
        };

        fetchAccountData();
    }, []);

    return { accountData, isLoading, error };
};

export default useAccountData;
