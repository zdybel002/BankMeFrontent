// BillSelectorContainer.js
import React, { useState } from "react";
import useAccountData from "../Practice/uzywam/useAccountData";
import BillSelect from "./BillSelect";

const BillSelectorContainer = () => {
    const { accountData, isLoading, error } = useAccountData();

    // Ustawiamy stan początkowy na pusty string ("")
    // - to spowoduje wyświetlenie placeholdera w BillSelect.
    const [selectedSourceBillId, setSelectedSourceBillId] = useState("");
    const [selectedTargetBillId, setSelectedTargetBillId] = useState("");

    // Funkcja obsługująca zmianę wyboru w selektorze ŹRÓDŁOWYM
    const handleSourceBillChange = (event) => {
        const newSourceId = event.target.value;
        setSelectedSourceBillId(newSourceId);

        // Resetujemy wybór rachunku docelowego
        setSelectedTargetBillId("");
    };

    // Funkcja obsługująca zmianę wyboru w selektorze DOCELOWYM
    const handleTargetBillChange = (event) => {
        setSelectedTargetBillId(event.target.value);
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

    // Lista rachunków DLA DRUGIEGO SELECTORA, z wyłączeniem rachunku źródłowego
    const targetBills = accountData.bills.filter(
        (bill) => bill.billId !== selectedSourceBillId
    );

    // --- Renderowanie komponentów ---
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
            <h2>Panel Przelewu</h2>

            {/* 1. SELEKTOR RACHUNKU ŹRÓDŁOWEGO (OD) */}
            <BillSelect
                label="Rachunek Źródłowy (OD KOGO)"
                selectId="source-bill-select"
                value={selectedSourceBillId} // Jest "" na starcie, więc placeholder jest widoczny
                onChange={handleSourceBillChange}
                bills={accountData.bills}
            />

            {/* 2. WARUNKOWE WYŚWIETLANIE SELEKTORA DOCELOWEGO (DO) */}
            {selectedSourceBillId && targetBills.length > 0 && (
                <div
                    style={{
                        marginTop: "30px",
                        borderTop: "1px dashed #ddd",
                        paddingTop: "20px",
                    }}
                >
                    <p style={{ fontWeight: "bold", marginBottom: "15px" }}>
                        Wybrano rachunek Źródłowy ID: {selectedSourceBillId}
                    </p>

                    <BillSelect
                        label="Rachunek Docelowy (DO KOGO)"
                        selectId="target-bill-select"
                        value={selectedTargetBillId} // Jest "" na starcie lub po resecie
                        onChange={handleTargetBillChange}
                        bills={targetBills}
                    />
                </div>
            )}

            {/* 3. PODSUMOWANIE WYBORÓW */}
            {selectedTargetBillId && selectedSourceBillId && (
                <div
                    style={{
                        marginTop: "20px",
                        padding: "10px",
                        backgroundColor: "#e9ecef",
                        borderRadius: "4px",
                    }}
                >
                    <h3>Podsumowanie Operacji:</h3>
                    <p>
                        Przelew Z rachunku ID:{" "}
                        <strong>{selectedSourceBillId}</strong>
                    </p>
                    <p>
                        Na rachunek ID: <strong>{selectedTargetBillId}</strong>
                    </p>
                </div>
            )}
        </div>
    );
};

export default BillSelectorContainer;
