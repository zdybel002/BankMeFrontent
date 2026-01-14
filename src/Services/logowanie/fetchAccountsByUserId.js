import { useState, useCallback } from "react";

const ACCOUNTS_URL = "http://localhost:8080/accounts";

const useUserAccounts = () => {
    const [accountData, setAccountData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // Używamy useCallback, aby funkcja była stabilna
    const fetchAccounts = useCallback(async (userId) => {
        if (!userId) {
            setError("Brak userId - nie można pobrać konta.");
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            // Dynamiczne doklejenie ID do adresu URL
            // Wynik: http://localhost:8080/accounts/123
            const response = await fetch(`${ACCOUNTS_URL}/${userId}`, {
                method: "GET", // Pobieranie danych
                headers: {
                    "Content-Type": "application/json",
                    // Jeśli API wymaga tokena, dodaj go tutaj:
                    // "Authorization": `Bearer ${token}`
                },
            });

            if (!response.ok) {
                throw new Error(
                    `Błąd pobierania konta: ${response.statusText}`
                );
            }

            const data = await response.json();
            setAccountData(data); // Zapisujemy pobrane dane w stanie
            console.log(data);
            return data;
        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, []);

    return { fetchAccounts, accountData, isLoading, error };
};

export default useUserAccounts;
