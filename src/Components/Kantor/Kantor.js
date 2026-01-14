import { useState } from "react";
import useCurrencyExchange from "../../Services/useCurrencyExchange";

const Kantor = () => {
    const { executeExchange, isLoading, error, exchangeResult } =
        useCurrencyExchange();

    const [formData, setFormData] = useState({
        account_id: 1,
        sourceCurrency: "EUR",
        targetCurrency: "PLN",
        amountToExchange: 48,
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await executeExchange(formData);
    };

    return (
        <div>
            <h2>Kantor</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="number"
                    value={formData.amountToExchange}
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            amountToExchange: e.target.value,
                        })
                    }
                />

                <button type="submit" disabled={isLoading}>
                    {isLoading ? "Wymiana..." : "Wymień"}
                </button>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {exchangeResult && (
                <pre>{JSON.stringify(exchangeResult, null, 2)}</pre>
            )}
        </div>
    );
};

export default Kantor;
