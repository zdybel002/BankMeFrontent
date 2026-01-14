import { useState } from "react";

const TestExchange = () => {
    const [amount, setAmount] = useState(48);
    const [sourceCurrency, setSourceCurrency] = useState("EUR");
    const [targetCurrency, setTargetCurrency] = useState("PLN");

    const sendTestRequest = async () => {
        try {
            const payload = {
                account_id: 1,
                sourceCurrency,
                targetCurrency,
                amountToExchange: Number(amount), // upewniamy się, że to liczba
            };

            const response = await fetch("http://localhost:8080/exchange", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            console.log("STATUS:", response.status);

            const text = await response.text();
            console.log("RESPONSE BODY:", text);
        } catch (error) {
            console.error("FETCH ERROR:", error);
        }
    };

    return (
        <div style={{ maxWidth: "400px", margin: "20px auto" }}>
            <h3>Test Exchange</h3>

            <div style={{ marginBottom: "10px" }}>
                <label>Kwota: </label>
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    style={{ width: "100%" }}
                />
            </div>

            <div style={{ marginBottom: "10px" }}>
                <label>Waluta źródłowa: </label>
                <select
                    value={sourceCurrency}
                    onChange={(e) => setSourceCurrency(e.target.value)}
                    style={{ width: "100%" }}
                >
                    <option value="EUR">EUR</option>
                    <option value="USD">USD</option>
                    <option value="PLN">PLN</option>
                </select>
            </div>

            <div style={{ marginBottom: "10px" }}>
                <label>Waluta docelowa: </label>
                <select
                    value={targetCurrency}
                    onChange={(e) => setTargetCurrency(e.target.value)}
                    style={{ width: "100%" }}
                >
                    <option value="PLN">PLN</option>
                    <option value="EUR">EUR</option>
                    <option value="USD">USD</option>
                </select>
            </div>

            <button
                onClick={sendTestRequest}
                style={{ width: "100%", padding: "10px" }}
            >
                Wyślij testowy request
            </button>
        </div>
    );
};

export default TestExchange;
