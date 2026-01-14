import React from "react";
import { useEffect, useState } from "react";

const TwoBillSelector = () => {
    const [bills, setBills] = useState([]);
    const [firstBill, setFirstBill] = useState("");
    const [secondBill, setSecondBill] = useState("");

    useEffect(() => {
        fetch("http://localhost:8080/accounts/1")
            .then((res) => res.json())
            .then((data) => {
                setBills(data.bills || []);
                // Domyślnie wybieramy pierwsze dwa różne rachunki, jeśli istnieją
                if (data.bills?.length > 0) setFirstBill(data.bills[0].billId);
                if (data.bills?.length > 1) setSecondBill(data.bills[1].billId);
            })
            .catch((err) => console.error("Błąd pobierania danych:", err));
    }, []);

    return (
        <div>
            <label htmlFor="firstBill">Wybierz pierwszy rachunek:</label>
            <select
                id="firstBill"
                value={firstBill}
                onChange={(e) => setFirstBill(e.target.value)}
            >
                {bills.map((bill) => (
                    <option key={bill.billId} value={bill.billId}>
                        {bill.amount} {bill.currency}
                    </option>
                ))}
            </select>

            <label htmlFor="secondBill">Wybierz drugi rachunek:</label>
            <select
                id="secondBill"
                value={secondBill}
                onChange={(e) => setSecondBill(e.target.value)}
            >
                {bills
                    .filter((bill) => bill.billId !== Number(firstBill)) // filtrujemy pierwszy wybór
                    .map((bill) => (
                        <option key={bill.billId} value={bill.billId}>
                            {bill.amount} {bill.currency}
                        </option>
                    ))}
            </select>

            <p>Wybrany pierwszy rachunek ID: {firstBill}</p>
            <p>Wybrany drugi rachunek ID: {secondBill}</p>
        </div>
    );
};
export default TwoBillSelector;
