import { useState } from "react";

// Używamy IP zamiast localhost, aby ominąć antywirusa
const API_URL = "http://127.0.0.1:8080/exchange";

const useCurrencyExchange = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [exchangeResult, setExchangeResult] = useState(null);

    const executeExchange = async (exchangeData) => {
        setIsLoading(true);
        setError(null);
        setExchangeResult(null);

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(exchangeData),
            });

            // 1. Pobieramy odpowiedź jako TEKST, a nie od razu JSON
            const textResponse = await response.text();

            // 2. Sprawdzamy status HTTP
            if (!response.ok) {
                // Próbujemy wyciągnąć treść błędu z tekstu (może to być JSON lub zwykły string)
                let errorMessage = `Błąd serwera: ${response.status}`;
                try {
                    const jsonError = JSON.parse(textResponse);
                    if (jsonError.message) errorMessage = jsonError.message;
                } catch (e) {
                    // Jeśli to nie JSON, użyj surowego tekstu, jeśli nie jest pusty
                    if (textResponse) errorMessage = textResponse;
                }
                throw new Error(errorMessage);
            }

            // 3. Parsujemy sukces
            let data;
            try {
                data = textResponse ? JSON.parse(textResponse) : {}; // Zabezpieczenie przed pustym ciałem
            } catch (e) {
                console.error(
                    "Błąd parsowania odpowiedzi serwera:",
                    textResponse
                );
                throw new Error("Serwer zwrócił niepoprawne dane (nie JSON).");
            }

            setExchangeResult(data);
            return { success: true, data: data };
        } catch (err) {
            console.error("Exchange error:", err);
            // Jeśli błąd to "Failed to fetch", to wina antywirusa/sieci
            let msg = err.message;
            if (msg.includes("Failed to fetch")) {
                msg =
                    "Nie można połączyć się z serwerem. Sprawdź czy backend działa i czy antywirus nie blokuje localhost.";
            }

            setError(msg);
            return { success: false, error: msg };
        } finally {
            setIsLoading(false);
        }
    };

    return { executeExchange, isLoading, error, exchangeResult };
};

export default useCurrencyExchange;
