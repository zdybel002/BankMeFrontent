import { useState } from "react";

// ZMIANA 1: Nowy adres URL do depozytu
const API_URL = "http://localhost:8080/deposit";

const useMakeDeposit = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [depositResult, setDepositResult] = useState(null);

    const executeDeposit = async (depositData) => {
        setIsLoading(true);
        setError(null);
        setDepositResult(null);

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(depositData),
            });

            // =========================================================
            // OBSŁUGA BŁĘDÓW SERWERA
            // =========================================================
            if (!response.ok) {
                let errorDetails = `Błąd serwera: ${response.status}`;
                const errorText = await response.text();

                if (errorText) {
                    try {
                        const errorJson = JSON.parse(errorText);
                        if (errorJson && errorJson.message) {
                            errorDetails += ` - ${errorJson.message}`;
                        } else if (errorJson) {
                            errorDetails += ` - ${JSON.stringify(errorJson)}`;
                        }
                    } catch (e) {
                        errorDetails += ` - ${errorText}`;
                    }
                }
                throw new Error(errorDetails);
            }

            // =========================================================
            // OBSŁUGA SUKCESU
            // =========================================================
            let data;
            const clonedResponse = response.clone();

            try {
                data = await response.json();
            } catch (e) {
                const responseText = await clonedResponse.text();
                if (
                    responseText.trim().toUpperCase() === "SUCCESS" ||
                    responseText.trim() === ""
                ) {
                    data = {
                        status: "Success",
                        message: "Depozyt wpłacony pomyślnie.",
                    };
                } else {
                    throw new Error(
                        `Odbiorca zwrócił nieoczekiwaną treść: ${responseText}`
                    );
                }
            }

            setDepositResult(data);
            console.log("Deposit successful:", data);
            return data;
        } catch (err) {
            console.error("Deposit error:", err);
            setError(err.message || "Nie udało się wpłacić środków.");
            return null;
        } finally {
            setIsLoading(false);
        }
    };

    return { executeDeposit, isLoading, error, depositResult };
};

export default useMakeDeposit;
