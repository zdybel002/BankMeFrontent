// BillCarousel.js
import React, { useState } from "react";
import useAccountData from "./useAccountData";

const BillCarousel = () => {
    // 1. Hook do pobierania danych
    const { accountData, isLoading, error } = useAccountData();

    // 2. Stan: Przechowuje indeks aktualnie wyświetlanego rachunku
    const [currentIndex, setCurrentIndex] = useState(0);

    // --- Obsługa stanów ładowania, błędów i braku danych ---
    if (isLoading) {
        return <div style={containerStyle}>Ładowanie danych rachunków...</div>;
    }

    if (error) {
        // Pamiętaj: Ten błąd wynika najpewniej z blokady CORS na serwerze 8080!
        return (
            <div style={{ ...containerStyle, color: "red" }}>
                Błąd ładowania danych (Sprawdź konsolę pod kątem CORS): {error}
            </div>
        );
    }

    const rawBills = accountData?.bills || [];

    if (rawBills.length === 0) {
        return (
            <div style={containerStyle}>Brak rachunków do wyświetlenia.</div>
        );
    }

    // =========================================================
    // 💡 NOWA LOGIKA SORTOWANIA: Główne Konto zawsze na początku
    // =========================================================
    const defaultBill = rawBills.find((bill) => bill.default);
    const otherBills = rawBills.filter((bill) => !bill.default);

    // Jeżeli znaleziono rachunek domyślny, tworzymy nową tablicę: [domyślny, ...reszta]
    const bills = defaultBill ? [defaultBill, ...otherBills] : rawBills;
    // =========================================================

    // --- Logika Nawigacji ---
    const maxIndex = bills.length - 1;
    const currentBill = bills[currentIndex];

    const handleNext = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === maxIndex ? 0 : prevIndex + 1
        );
    };

    const handlePrevious = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? maxIndex : prevIndex - 1
        );
    };

    // --- Renderowanie ---
    return (
        <div style={containerStyle}>
            <h2>Rachunki Konta: {accountData?.name}</h2>

            <div style={cardStyle}>
                {currentBill && (
                    <>
                        <h3>Karta Rachunku #{currentBill.billId}</h3>
                        <p>
                            <strong>Typ:</strong>{" "}
                            {currentBill.default ? (
                                <span
                                    style={{
                                        color: "green",
                                        fontWeight: "bold",
                                    }}
                                >
                                    {" "}
                                    KONTO GŁÓWNE
                                </span>
                            ) : (
                                <span> Standardowe</span>
                            )}
                        </p>
                        <p>
                            <strong>Kwota: </strong>
                            {/* Waluta dodana w poprzedniej iteracji */}
                            {currentBill.amount.toFixed(2)}
                            <a> </a>
                            {currentBill.currency}{" "}
                        </p>

                        <p
                            style={{
                                marginTop: "20px",
                                fontSize: "0.9em",
                                color: "#666",
                            }}
                        >
                            Rachunek {currentIndex + 1} z {bills.length}
                        </p>
                    </>
                )}
            </div>

            {/* Kontrolki Nawigacji (Strzałki) */}
            <div style={controlsStyle}>
                <button onClick={handlePrevious} style={buttonStyle}>
                    {"<-- Poprzedni"}
                </button>
                <button onClick={handleNext} style={buttonStyle}>
                    {"Następny -->"}
                </button>
            </div>
        </div>
    );
};

export default BillCarousel;

// --- Proste Style ---
const containerStyle = {
    padding: "25px",
    border: "2px solid #5a5a5a",
    borderRadius: "10px",
    maxWidth: "400px",
    margin: "30px auto",
    textAlign: "center",
};

const cardStyle = {
    padding: "20px",
    margin: "20px 0",
    border: "1px solid #ccc",
    borderRadius: "8px",
    backgroundColor: "#f9f9f9",
    textAlign: "left",
};

const controlsStyle = {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
};

const buttonStyle = {
    padding: "10px 15px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
};
