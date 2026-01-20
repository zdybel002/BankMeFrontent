import React, { useState, useEffect } from "react";
import { useUser } from "../../../Context/UserContext";
import style from "./Dashboard.module.css";

const Dashboard = () => {
    const { userData, isLoading, error } = useUser();
    const [isCopied, setIsCopied] = useState(false);

    // Stan do przechowywania ID aktualnie wybranego rachunku (do wyświetlania po lewej)
    const [selectedBillId, setSelectedBillId] = useState(null);

    // Ustawienie domyślnego rachunku po załadowaniu danych
    useEffect(() => {
        if (userData?.bills) {
            const defaultBill = userData.bills.find((b) => b.isDefault);
            if (defaultBill) {
                setSelectedBillId(defaultBill.billId);
            } else if (userData.bills.length > 0) {
                setSelectedBillId(userData.bills[0].billId);
            }
        }
    }, [userData]);

    // Znalezienie aktywnego rachunku na podstawie wyboru lub domyślnego
    const activeBill = userData?.bills?.find(
        (bill) => bill.billId === selectedBillId
    );

    const handleCopyIban = () => {
        if (activeBill?.iban) {
            navigator.clipboard.writeText(activeBill.iban);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        }
    };

    // Helper do sformatowania kwoty (spacja jako separator tysięcy)
    const formatAmount = (amount) => {
        return amount
            ? amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, " ")
            : "0.00";
    };

    // Helper do generowania nazwy konta (bo w JSON brakuje pola "name" dla billa)
    const getAccountName = (bill) => {
        if (bill.isDefault) return "Konto Główne";
        return `Konto ${bill.currency}`;
    };

    if (isLoading)
        return <div className={style.container}>Ładowanie danych...</div>;
    if (error) return <div className={style.container}>Błąd: {error}</div>;

    return (
        <div className={style.container}>
            <div className={style.cardsWrapper}>
                {/* --- LEWA KARTA: BALANCE --- */}
                <div className={style.card}>
                    <div className={style.cardHeader}>
                        <span className={style.cardTitle}>Balance</span>
                    </div>

                    {activeBill ? (
                        <div className={style.balanceContent}>
                            <div className={style.balanceAmount}>
                                {/* Symbol waluty przed lub po kwocie zależnie od preferencji */}
                                {billCurrencySymbol(activeBill.currency)}{" "}
                                {formatAmount(activeBill.amount)}
                            </div>

                            <div className={style.ibanSection}>
                                <span className={style.ibanLabel}>IBAN</span>
                                <div className={style.ibanRow}>
                                    <span className={style.iban}>
                                        {activeBill.iban}
                                    </span>
                                    <button
                                        className={style.copyBtn}
                                        onClick={handleCopyIban}
                                    >
                                        {isCopied ? (
                                            <span style={{ color: "green" }}>
                                                ✓
                                            </span>
                                        ) : (
                                            "📋"
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <p className={style.noData}>Brak rachunków.</p>
                    )}
                </div>

                {/* --- PRAWA KARTA: ACCOUNTS --- */}
                <div className={style.card}>
                    <div className={style.cardHeader}>
                        <span className={style.cardTitle}>Accounts</span>
                        <button className={style.addButton}>+</button>
                    </div>

                    <div className={style.accountsList}>
                        {userData?.bills?.map((bill) => (
                            <div
                                key={bill.billId}
                                className={`${style.accountRow} ${
                                    selectedBillId === bill.billId
                                        ? style.activeRow
                                        : ""
                                }`}
                                onClick={() => setSelectedBillId(bill.billId)}
                            >
                                <div className={style.accountInfo}>
                                    {/* Ikona portfela */}
                                    <div className={style.accountIcon}></div>
                                    <div className={style.accountNameWrapper}>
                                        <span className={style.accountName}>
                                            {getAccountName(bill)}
                                        </span>
                                        {/* Opcjonalnie wyświetlamy IBAN skrócony pod nazwą */}
                                        <span className={style.accountSubtext}>
                                            ...{bill.iban.slice(-4)}
                                        </span>
                                    </div>
                                </div>
                                <div className={style.accountAmount}>
                                    {billCurrencySymbol(bill.currency)}{" "}
                                    {formatAmount(bill.amount)}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={style.viewAll}>View all accounts</div>
                </div>
            </div>
        </div>
    );
};

// Prosty helper do symboli walut
const billCurrencySymbol = (currency) => {
    switch (currency) {
        case "EUR":
            return "€";
        case "USD":
            return "$";
        case "PLN":
            return "zł"; // lub 'zł' na końcu
        default:
            return currency;
    }
};

export default Dashboard;
