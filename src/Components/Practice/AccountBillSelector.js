import React, { useState, useEffect } from "react";

const AccountBillSelector = () => {
    // Lista kont — możesz też pobrać dynamicznie
    const [accounts] = useState([
        { accountId: 1, name: "Roman" },
        { accountId: 2, name: "Anna" },
        { accountId: 3, name: "Piotr" },
    ]);

    const [selectedAccount, setSelectedAccount] = useState(1); // domyślnie pierwsze konto
    const [bills, setBills] = useState([]);
    const [selectedBill, setSelectedBill] = useState("");

    // Fetch rachunków dla wybranego konta
    useEffect(() => {
        fetch(`http://localhost:8080/accounts/${selectedAccount}`)
            .then((res) => res.json())
            .then((data) => {
                setBills(data.bills || []);
                const defaultBill =
                    data.bills?.find((b) => b.default)?.billId || "";
                setSelectedBill(defaultBill);
            })
            .catch((err) => console.error("Błąd pobierania danych:", err));
    }, [selectedAccount]);

    const handleAccountChange = (e) => {
        setSelectedAccount(Number(e.target.value));
    };

    const handleBillChange = (e) => {
        setSelectedBill(e.target.value);
    };

    return (
        <div>
            <label htmlFor="accounts">Wybierz konto:</label>
            <select
                id="accounts"
                value={selectedAccount}
                onChange={handleAccountChange}
            >
                {accounts.map((account) => (
                    <option key={account.accountId} value={account.accountId}>
                        {account.name}
                    </option>
                ))}
            </select>

            <label htmlFor="bills">Wybierz rachunek:</label>
            <select id="bills" value={selectedBill} onChange={handleBillChange}>
                {bills.map((bill) => (
                    <option key={bill.billId} value={bill.billId}>
                        {bill.amount} {bill.currency}
                    </option>
                ))}
            </select>

            <p>Wybrane konto ID: {selectedAccount}</p>
            <p>Wybrany rachunek ID: {selectedBill}</p>
        </div>
    );
};

export default AccountBillSelector;
