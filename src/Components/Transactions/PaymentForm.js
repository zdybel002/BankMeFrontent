// PaymentForm.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useMakePayment from "../../Services/TransactionsFetch/fetchMakePayment";

const PaymentForm = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        bill_iban: "",
        amount: "",
    });

    const { executePayment, isLoading, error, paymentResult } =
        useMakePayment();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            // POPRAWKA 1: Konwertujemy na liczbę TYLKO "amount".
            // "bill_iban" musi pozostać stringiem (tekstem).
            [name]: name === "amount" ? Number(value) : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Walidacja
        if (!formData.bill_iban || !formData.amount || formData.amount <= 0) {
            alert("Proszę podać poprawny ID konta i kwotę większą niż 0.");
            return;
        }

        // POPRAWKA 2: Budowanie obiektu do wysłania
        const paymentData = {
            bill_iban: formData.bill_iban, // Wysyłamy jako String ("PL...")
            amount: Number(formData.amount), // Wysyłamy jako Number (200)
        };

        // Debugowanie - zobacz w konsoli co dokładnie jest wysyłane
        console.log(
            "Wysyłane dane (payload):",
            JSON.stringify(paymentData, null, 2)
        );

        const success = await executePayment(paymentData);

        if (success) {
            setFormData({ bill_iban: "", amount: "" });
            navigate("/");
        }
    };

    return (
        <div>
            <h2>Formularz Płatności</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="account_id">ID Konta Docelowego:</label>
                    <input
                        type="text"
                        id="account_id"
                        name="bill_iban" // Upewnij się, że name to bill_iban (zgodnie ze stanem)
                        value={formData.bill_iban}
                        onChange={handleChange}
                        required
                        disabled={isLoading}
                        placeholder="np. PL12349010140000071219812874"
                    />
                </div>
                <div>
                    <label htmlFor="amount">Kwota (PLN):</label>
                    <input
                        type="number"
                        id="amount"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        required
                        min="0.01"
                        step="0.01"
                        disabled={isLoading}
                    />
                </div>
                <button type="submit" disabled={isLoading}>
                    {isLoading ? "Wysyłanie..." : "Wykonaj Płatność"}
                </button>
            </form>

            {/* Sekcja statusu operacji */}
            {isLoading && <p>Ładowanie...</p>}

            {error && <div style={{ color: "red" }}>**Błąd:** {error}</div>}

            {paymentResult && (
                <div>
                    **Sukces!** Płatność wykonana pomyślnie.
                    <pre>{JSON.stringify(paymentResult, null, 2)}</pre>
                </div>
            )}
        </div>
    );
};

export default PaymentForm;
