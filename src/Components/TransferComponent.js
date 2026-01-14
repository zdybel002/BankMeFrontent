import useTransferFunds from "../Services/fetchTransfer";
import { useState } from "react";

const TransferComponent = () => {
    // 1. Zdefiniowanie stanu dla danych wprowadzanych przez użytkownika
    const [formData, setFormData] = useState({
        account_id_from: "",
        account_id_to: "",
        amount: "",
    });

    const { executeTransfer, isLoading, error, transferResult } =
        useTransferFunds();

    // 2. Obsługa zmian w polach formularza
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // 3. Obsługa wysłania transferu
    const handleTransfer = async () => {
        // Ważne: Konwertujemy ID na liczby całkowite i kwotę na liczbę (lub używamy ich tak, jak w API)
        const dataToSend = {
            account_id_from: parseInt(formData.account_id_from, 10),
            account_id_to: parseInt(formData.account_id_to, 10),
            // W zależności od wymagań API, amount może być parsowane jako liczba dziesiętna lub pozostawione jako string.
            // Zakładam tutaj, że API przyjmuje liczbę.
            amount: parseFloat(formData.amount),
        };

        // Prosta walidacja przed wysłaniem
        if (
            isNaN(dataToSend.account_id_from) ||
            isNaN(dataToSend.account_id_to) ||
            isNaN(dataToSend.amount) ||
            dataToSend.amount <= 0
        ) {
            alert(
                "Proszę wypełnić wszystkie pola poprawnymi wartościami liczbowymi."
            );
            return;
        }

        // Przechwycenie wyniku: 'success' będzie prawdą (truthy), jeśli hook zwróci dane
        const success = await executeTransfer(dataToSend);

        // Zresetowanie formularza, jeśli operacja zakończyła się sukcesem
        if (success) {
            // Wymaga dostępu do funkcji setFormData zdefiniowanej w komponencie (useState)
            setFormData({
                account_id_from: "",
                account_id_to: "",
                amount: "",
            });
        }
    };

    return (
        <div>
            <h2>Wprowadź dane transferu</h2>

            {/* Pole 1: Konto źródłowe */}
            <div>
                <label htmlFor="account_id_from">Konto Źródłowe (ID): </label>
                <input
                    type="number"
                    id="account_id_from"
                    name="account_id_from"
                    value={formData.account_id_from}
                    onChange={handleChange}
                    disabled={isLoading}
                />
            </div>

            {/* Pole 2: Konto docelowe */}
            <div>
                <label htmlFor="account_id_to">Konto Docelowe (ID): </label>
                <input
                    type="number"
                    id="account_id_to"
                    name="account_id_to"
                    value={formData.account_id_to}
                    onChange={handleChange}
                    disabled={isLoading}
                />
            </div>

            {/* Pole 3: Kwota */}
            <div>
                <label htmlFor="amount">Kwota: </label>
                <input
                    type="number"
                    id="amount"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    disabled={isLoading}
                    step="0.01" // Umożliwia wprowadzanie kwot z groszami
                />
            </div>

            <br />

            {/* Przycisk wyzwalający transfer */}
            <button onClick={handleTransfer} disabled={isLoading}>
                {isLoading ? "Przetwarzanie..." : "Wykonaj Transfer"}
            </button>

            {/* Sekcja wyników i błędów */}
            {error && <p style={{ color: "red" }}>Błąd: {error}</p>}

            {transferResult && (
                <p style={{ color: "green" }}>
                    Transfer zakończony sukcesem! Szczegóły:{" "}
                    {JSON.stringify(transferResult, null, 2)}
                </p>
            )}
        </div>
    );
};

export default TransferComponent;
