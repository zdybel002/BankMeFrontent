import React, { useState } from "react";
import { useUser } from "../../../Context/UserContext"; // Importujesz hook z kontekstu
import style from "./Dashboard.module.css";

const Dashboard = () => {
    // Pobierasz dane z "chmury" (kontekstu)
    const { userData, isLoading, error, refreshUserData } = useUser();
    const [isCopied, setIsCopied] = useState(false);

    // Logika wyboru rachunku
    const activeBill =
        userData?.bills?.find((bill) => bill.isDefault) || userData?.bills?.[0];

    const handleCopyIban = () => {
        if (activeBill?.iban) {
            navigator.clipboard.writeText(activeBill.iban);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        }
    };

    if (isLoading)
        return <div className={style.container}>Ładowanie danych...</div>;
    if (error) return <div className={style.container}>Błąd: {error}</div>;

    return (
        <div className={style.container}>
            {/* Przycisk do ręcznego odświeżenia danych (np. po przelewie) */}
            {/* <button onClick={refreshUserData}>Odśwież</button> */}

            <div className={style.cardsContainer}>
                <div className={style.card}>
                    <div className={style.cardTitle}>Balance</div>

                    {activeBill ? (
                        <>
                            <div className={style.balanceAmount}>
                                {activeBill.amount?.toFixed(2) || "0.00"}{" "}
                                {activeBill.currency}
                            </div>
                            {/* ... reszta kodu JSX ... */}
                            <div className={style.ibanSection}>
                                <span>IBAN:</span>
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
                        </>
                    ) : (
                        <p style={{ padding: "20px" }}>Brak rachunków.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
