import { useState } from "react";

// WAŻNE: Zmiana adresu URL zgodnie z Twoją prośbą
const API_URL = "http://localhost:8080/payments";

const useMakePayment = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [paymentResult, setPaymentResult] = useState(null);

    const executePayment = async (paymentData) => {
        setIsLoading(true);
        setError(null);
        setPaymentResult(null);

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(paymentData),
            });

            // =========================================================
            // OBSŁUGA BŁĘDÓW SERWERA (response.ok === false)
            // =========================================================
            if (!response.ok) {
                let errorDetails = `Błąd serwera: ${response.status}`;

                // Używamy .text() raz, aby bezpiecznie odczytać treść błędu.
                const errorText = await response.text();

                if (errorText) {
                    // Próba parsowania JSON w tekście błędu (dla czytelności)
                    try {
                        const errorJson = JSON.parse(errorText);
                        if (errorJson && errorJson.message) {
                            errorDetails += ` - ${errorJson.message}`;
                        } else if (errorJson) {
                            errorDetails += ` - ${JSON.stringify(errorJson)}`;
                        }
                    } catch (e) {
                        // Jeśli nie jest to JSON, dodaj jako zwykły tekst
                        errorDetails += ` - ${errorText}`;
                    }
                }
                throw new Error(errorDetails);
            }

            // =========================================================
            // OBSŁUGA UDANYCH ODPOWIEDZI (response.ok === true)
            // Używamy response.clone() do bezpiecznego parsowania JSON/Tekst
            // =========================================================
            let data;

            // Klonujemy odpowiedź, aby móc ją odczytać dwukrotnie, jeśli pierwsza próba parsowania JSON zawiedzie.
            const clonedResponse = response.clone();

            try {
                // 1. Próba parsowania jako JSON na oryginale
                data = await response.json();
            } catch (e) {
                // 2. Jeśli parsowanie JSON się nie powiedzie, odczytujemy kopię jako tekst
                const responseText = await clonedResponse.text();

                if (
                    responseText.trim().toUpperCase() === "SUCCESS" ||
                    responseText.trim() === ""
                ) {
                    // Jeśli sukces to czysty tekst lub odpowiedź jest pusta, tworzymy spójny obiekt.
                    data = {
                        status: "Success",
                        message: "Płatność wykonana pomyślnie.",
                    };
                } else {
                    // W przeciwnym razie jest to nieoczekiwana treść
                    throw new Error(
                        `Odbiorca zwrócił nieoczekiwaną treść: ${responseText}`
                    );
                }
            }

            setPaymentResult(data);
            console.log("Payment successful:", data);

            // Zwracanie pełnego obiektu data (zgodnie z drugim podanym kodem)
            return data;
        } catch (err) {
            console.error("Payment error:", err);
            setError(err.message || "Nie udało się wykonać płatności.");

            // Zwracanie null w przypadku błędu (zgodnie z drugim podanym kodem)
            return null;
        } finally {
            setIsLoading(false);
        }
    };

    return { executePayment, isLoading, error, paymentResult };
};

export default useMakePayment;
