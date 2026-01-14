// DualBillSelector.js
import React, { useState, useEffect } from "react";
import useAccountData from "./uzywam/useAccountData";
import BillSelect from "../Transfer/BillSelect";

// --- GŁÓWNY KOMPONENT ---
const DualBillSelector = () => {
    // 1. Pobieranie danych z Twojego hooka
    const { accountData, isLoading, error } = useAccountData();

    // 2. Stany dla dwóch niezależnych wyborów
    const [selectedBillA, setSelectedBillA] = useState("");
    const [selectedBillB, setSelectedBillB] = useState("");

    // 3. Ustawienie domyślnych wyborów po załadowaniu danych
    useEffect(() => {
        if (accountData && accountData.bills.length > 0) {
            const bills = accountData.bills;

            // Ustaw Rachunek A na pierwszy znaleziony (domyślny lub pierwszy)
            const defaultA = bills.find((bill) => bill.default) || bills[0];
            setSelectedBillA(defaultA.billId.toString());

            // Ustaw Rachunek B na drugi rachunek, jeśli istnieje
            const defaultB = bills.find(
                (bill) => bill.billId !== defaultA.billId
            );
            if (defaultB) {
                setSelectedBillB(defaultB.billId.toString());
            } else if (bills.length > 0) {
                setSelectedBillB(defaultA.billId.toString());
            }
        }
    }, [accountData]);

    // --- Obsługa stanów ładowania i błędów ---
    if (isLoading) {
        return <div style={containerStyle}>Ładowanie danych rachunków...</div>;
    }

    if (error) {
        return (
            <div style={{ ...containerStyle, color: "red" }}>
                Błąd ładowania danych: {error}
            </div>
        );
    }

    const bills = accountData?.bills || [];

    if (bills.length === 0) {
        return (
            <div style={containerStyle}>Brak rachunków do wyświetlenia.</div>
        );
    }

    // --- Renderowanie ---
    return (
        <div style={containerStyle}>
            <h2>Wybór Rachunków Konta: {accountData?.name}</h2>

            {/* Rachunek A - używamy BillSelect */}
            <BillSelect
                label="Rachunek Wyboru A"
                selectId="bill-a"
                value={selectedBillA}
                onChange={(e) => setSelectedBillA(e.target.value)}
                bills={bills}
            />

            {/* Rachunek B - używamy BillSelect */}
            <BillSelect
                label="Rachunek Wyboru B"
                selectId="bill-b"
                value={selectedBillB}
                onChange={(e) => setSelectedBillB(e.target.value)}
                bills={bills}
            />

            <div style={resultStyle}>
                <p>Wybrany Rachunek A: **ID #{selectedBillA}**</p>
                <p>Wybrany Rachunek B: **ID #{selectedBillB}**</p>
            </div>
        </div>
    );
};

export default DualBillSelector;

// Proste style
const containerStyle = {
    padding: "25px",
    border: "2px solid #0056b3",
    borderRadius: "10px",
    maxWidth: "500px",
    margin: "30px auto",
};

const resultStyle = {
    marginTop: "20px",
    padding: "10px",
    borderTop: "1px dashed #ccc",
};
