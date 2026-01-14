import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// Pamiętaj o poprawnym imporcie nowego hooka
import useMakeDeposit from ".././../Services/TransactionsFetch/useMakeDeposit";

const DepositForm = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        bill_iban: "", // Pozostawiamy nazwę klucza zgodną z API
        amount: "",
    });

    // Używamy hooka do depozytu
    const { executeDeposit, isLoading, error, depositResult } =
        useMakeDeposit();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: name === "amount" ? Number(value) : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Walidacja
        if (!formData.bill_iban || !formData.amount || formData.amount <= 0) {
            alert("Proszę podać poprawny numer konta i kwotę większą niż 0.");
            return;
        }

        // Budowanie obiektu zgodnie z wymaganiami backendu:
        // { "bill_iban": "...", "amount": 200 }
        const depositData = {
            bill_iban: formData.bill_iban,
            amount: Number(formData.amount),
        };

        console.log(
            "Wysyłane dane (depozyt):",
            JSON.stringify(depositData, null, 2)
        );

        const success = await executeDeposit(depositData);

        if (success) {
            alert("Konto zostało zasilone!");
            setFormData({ bill_iban: "", amount: "" });
            // Tutaj możesz przekierować np. do dashboardu lub historii
            navigate("/");
        }
    };

    return (
        <div>
            <h2>Zasilenie Konta (Depozyt)</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    {/* Zmieniłem etykietę, żeby było jasne, że to konto DO ZASILENIA */}
                    <label htmlFor="deposit_account">
                        Numer konta do zasilenia:
                    </label>
                    <input
                        type="text"
                        id="deposit_account"
                        name="bill_iban" // Name musi zostać bill_iban, by pasowało do state
                        value={formData.bill_iban}
                        onChange={handleChange}
                        required
                        disabled={isLoading}
                        placeholder="np. PL12349010140000071219812874"
                    />
                </div>
                <div>
                    <label htmlFor="amount">Kwota wpłaty (PLN):</label>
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
                    {isLoading ? "Przetwarzanie..." : "Wpłać środki"}
                </button>
            </form>

            {/* Sekcja statusu operacji */}
            {isLoading && <p>Trwa realizacja wpłaty...</p>}

            {error && (
                <div style={{ color: "red" }}>
                    <strong>Błąd wpłaty:</strong> {error}
                </div>
            )}

            {depositResult && (
                <div style={{ color: "green", marginTop: "10px" }}>
                    <strong>Sukces!</strong> Środki zostały dodane do konta.
                    <pre>{JSON.stringify(depositResult, null, 2)}</pre>
                </div>
            )}
        </div>
    );
};

export default DepositForm;
