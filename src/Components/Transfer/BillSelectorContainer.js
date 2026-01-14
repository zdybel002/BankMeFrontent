// BillSelectorContainer.js
import React, { useState, useEffect } from "react";
import useAccountData from "../Practice/uzywam/useAccountData"; // Załóżmy, że useAccountData.js jest w tym samym katalogu
import BillSelect from "./BillSelect"; // Załóżmy, że BillSelect.js jest w tym samym katalogu

const BillSelectorContainer = () => {
    // 1. Użycie hooka do pobierania danych
    const { accountData, isLoading, error } = useAccountData();

    // 2. Stan do przechowywania wybranego rachunku
    const [selectedBillId, setSelectedBillId] = useState("");

    // Ustawienie domyślnego rachunku (GŁÓWNY) po załadowaniu danych
    useEffect(() => {
        if (accountData && accountData.bills && accountData.bills.length > 0) {
            const defaultBill = accountData.bills.find((bill) => bill.default);
            // Ustaw jako domyślny, jeśli istnieje, lub pierwszy z listy
            setSelectedBillId(
                defaultBill ? defaultBill.billId : accountData.bills[0].billId
            );
        }
    }, [accountData]); // Wywołuje się, gdy accountData się zmieni (czyli po pobraniu danych)

    // Funkcja obsługująca zmianę wyboru
    const handleBillChange = (event) => {
        setSelectedBillId(event.target.value);
    };

    // --- Logika wyświetlania stanu ładowania/błędu ---
    if (isLoading) {
        return (
            <div style={{ padding: "20px" }}>Ładowanie danych rachunków...</div>
        );
    }

    if (error) {
        return (
            <div style={{ padding: "20px", color: "red" }}>
                Błąd: Nie udało się załadować danych konta. ({error})
            </div>
        );
    }

    if (!accountData || !accountData.bills || accountData.bills.length === 0) {
        return (
            <div style={{ padding: "20px" }}>Brak dostępnych rachunków.</div>
        );
    }

    // --- Renderowanie BillSelect z danymi ---
    return (
        <div
            style={{
                maxWidth: "400px",
                margin: "50px auto",
                padding: "20px",
                border: "1px solid #ccc",
                borderRadius: "8px",
            }}
        >
            <h2>Wybór Rachunku</h2>
            <BillSelect
                label="Twój rachunek"
                selectId="bill-select"
                value={selectedBillId}
                onChange={handleBillChange}
                bills={accountData.bills} // Przekazanie listy rachunków
            />
            {selectedBillId && (
                <p>
                    Wybrano rachunek o ID: <strong>{selectedBillId}</strong>
                </p>
            )}
        </div>
    );
};

export default BillSelectorContainer;
