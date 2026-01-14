import { useState } from "react";

const API_URL = "http://127.0.0.1:8080/transfers";

const useTransferMoney = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [transferResult, setTransferResult] = useState(null);

    const executeTransfer = async (transferData) => {
        setIsLoading(true);
        setError(null);
        setTransferResult(null);

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(transferData),
            });

            const textResponse = await response.text();

            // 2. Sprawdzamy status HTTP (Błędy 4xx, 5xx)
            if (!response.ok) {
                let errorMessage = `Błąd serwera: ${response.status}`;
                try {
                    const jsonError = JSON.parse(textResponse);
                    if (jsonError.message) errorMessage = jsonError.message;
                } catch (e) {
                    if (textResponse) errorMessage = textResponse;
                }
                throw new Error(errorMessage);
            }

            // --- POPRAWKA TUTAJ ---
            // 3. Parsujemy sukces (obsługa JSON ORAZ zwykłego tekstu)
            let data;
            try {
                // Próbujemy parsować JSON
                data = textResponse ? JSON.parse(textResponse) : {};
            } catch (e) {
                // Jeśli parsowanie nie wyszło, ale status HTTP był OK (np. 200),
                // to znaczy, że serwer wysłał zwykły tekst "Przelew wykonany pomyślnie".
                // Nie traktujemy tego jako błąd!
                console.warn(
                    "Serwer zwrócił zwykły tekst (nie JSON), ale status jest OK."
                );
                data = { message: textResponse };
            }
            // ----------------------

            setTransferResult(data);
            return { success: true, data: data };
        } catch (err) {
            console.error("Transfer error:", err);
            let msg = err.message;
            if (msg.includes("Failed to fetch")) {
                msg =
                    "Nie można połączyć się z serwerem. Sprawdź backend i antywirusa.";
            }

            setError(msg);
            return { success: false, error: msg };
        } finally {
            setIsLoading(false);
        }
    };

    return { executeTransfer, isLoading, error, transferResult };
};

export default useTransferMoney;
