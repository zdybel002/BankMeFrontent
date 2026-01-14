import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // <--- 1. IMPORTUJEMY HOOK
import { useUser } from "../../Context/UserContext";
import useCurrencyExchange from "../../Services/TransactionsFetch/fretchExchange";
import styles from "./BillSelector.module.css";

const BillSelector = () => {
    const { userData, isLoading: isUserLoading, error: userError } = useUser();

    // 2. INICJALIZACJA HOOKA NAWIGACJI
    const navigate = useNavigate();

    const { executeExchange, isLoading: isExchangeLoading } =
        useCurrencyExchange();

    const [sourceBillId, setSourceBillId] = useState("");
    const [targetBillId, setTargetBillId] = useState("");
    const [amount, setAmount] = useState("");

    // --- 1. Ustawienie domyślnych rachunków ---
    useEffect(() => {
        if (userData && userData.bills && userData.bills.length > 0) {
            const defaultBill = userData.bills.find((bill) => bill.isDefault);

            if (defaultBill) {
                setSourceBillId(defaultBill.billId);
            } else {
                setSourceBillId(userData.bills[0].billId);
            }

            if (userData.bills.length > 1) {
                const otherBill = userData.bills.find(
                    (b) =>
                        b.billId !==
                        (defaultBill
                            ? defaultBill.billId
                            : userData.bills[0].billId)
                );
                if (otherBill) setTargetBillId(otherBill.billId);
            }
        }
    }, [userData]);

    if (isUserLoading) return <div>Ładowanie danych użytkownika...</div>;
    if (userError) return <div>Wystąpił błąd użytkownika: {userError}</div>;
    if (!userData || !userData.bills)
        return <div>Brak dostępnych rachunków.</div>;

    const bills = userData.bills;
    const sourceBill = bills.find(
        (b) => b.billId.toString() === sourceBillId.toString()
    );

    const getBillDetails = (id) => {
        const bill = bills.find((b) => b.billId.toString() === id.toString());
        return bill
            ? `${bill.amount.toFixed(2)} ${bill.currency} (${bill.iban})`
            : "Nie wybrano";
    };

    const isAmountValid =
        amount &&
        parseFloat(amount) > 0 &&
        sourceBill &&
        parseFloat(amount) <= sourceBill.amount;

    // --- FUNKCJA OBSŁUGI Z NAWIGACJĄ ---
    const handleSubmit = async () => {
        if (!sourceBillId || !targetBillId || !amount) return;

        const srcBill = bills.find(
            (b) => b.billId.toString() === sourceBillId.toString()
        );
        const trgBill = bills.find(
            (b) => b.billId.toString() === targetBillId.toString()
        );

        if (!srcBill || !trgBill) {
            alert("Błąd: Nie znaleziono danych rachunków.");
            return;
        }

        const exchangeData = {
            account_id: userData.accountId,
            sourceCurrency: srcBill.currency,
            targetCurrency: trgBill.currency,
            amountToExchange: parseFloat(amount),
        };

        const result = await executeExchange(exchangeData);

        if (result && result.success) {
            // Sprawdzamy czy result istnieje i czy sukces
            // --- SCENARIUSZ SUKCESU ---

            // 1. Wyświetlamy Alert (Użytkownik klika OK)
            alert(
                `SUKCES!\n\nPrzelew wykonany pomyślnie.\nWymieniono: ${amount} ${srcBill.currency} na ${trgBill.currency}.`
            );

            // 2. Przekierowujemy na stronę główną
            navigate("/");
        } else {
            // --- SCENARIUSZ BŁĘDU ---
            alert(
                `BŁĄD!\n\n${result?.error || "Nie udało się wykonać przelewu."}`
            );
        }
    };

    return (
        <div className={styles.container}>
            <h3>Wymiana walut / Przelew</h3>
            <p>
                Właściciel: <strong>{userData.name}</strong>
            </p>

            {/* SEKCJA 1: ŹRÓDŁO */}
            <div className={styles.section}>
                <label htmlFor="source-bill" className={styles.label}>
                    Z rachunku (Źródło):
                </label>
                <select
                    id="source-bill"
                    value={sourceBillId}
                    onChange={(e) => {
                        setSourceBillId(e.target.value);
                        setAmount("");
                    }}
                    className={styles.select}
                    disabled={isExchangeLoading}
                >
                    {bills.map((bill) => (
                        <option key={bill.billId} value={bill.billId}>
                            {bill.currency} - {bill.amount.toFixed(2)} (...
                            {bill.iban.slice(-4)})
                        </option>
                    ))}
                </select>
                <small className={styles.details}>
                    Dostępne:{" "}
                    {sourceBill
                        ? `${sourceBill.amount.toFixed(2)} ${
                              sourceBill.currency
                          }`
                        : "0.00"}
                </small>
            </div>

            {/* SEKCJA 2: CEL */}
            <div className={styles.section}>
                <label htmlFor="target-bill" className={styles.label}>
                    Na rachunek (Docelowy):
                </label>
                <select
                    id="target-bill"
                    value={targetBillId}
                    onChange={(e) => setTargetBillId(e.target.value)}
                    className={styles.select}
                    disabled={isExchangeLoading}
                >
                    <option value="" disabled>
                        -- Wybierz rachunek --
                    </option>
                    {bills
                        .filter(
                            (bill) =>
                                bill.billId.toString() !==
                                sourceBillId.toString()
                        )
                        .map((bill) => (
                            <option key={bill.billId} value={bill.billId}>
                                {bill.currency} - {bill.amount.toFixed(2)} (...
                                {bill.iban.slice(-4)})
                            </option>
                        ))}
                </select>
                <small className={styles.details}>
                    Wybrano: {getBillDetails(targetBillId)}
                </small>
            </div>

            {/* SEKCJA 3: KWOTA */}
            <div className={styles.section}>
                <label htmlFor="amount" className={styles.label}>
                    Kwota do wymiany:
                </label>
                <input
                    id="amount"
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className={styles.input}
                    disabled={isExchangeLoading}
                />
                {amount &&
                    sourceBill &&
                    parseFloat(amount) > sourceBill.amount && (
                        <span className={styles.error}>
                            Brak wystarczających środków.
                        </span>
                    )}
            </div>

            <button
                disabled={
                    !sourceBillId ||
                    !targetBillId ||
                    !isAmountValid ||
                    isExchangeLoading
                }
                className={styles.button}
                onClick={handleSubmit}
            >
                {isExchangeLoading ? "Przetwarzanie..." : "Wymień walutę"}
            </button>
        </div>
    );
};

export default BillSelector;
