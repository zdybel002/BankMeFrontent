import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../Context/UserContext";
// ZMIANA 1: Import nowego hooka (zakładam ścieżkę, dostosuj jeśli plik leży gdzie indziej)
import useMakePayment from "../../Services/TransactionsFetch/fetchMakePayment";

import styles from "./PaymentForm.module.css";

const TransferForm = () => {
    const { userData, isLoading: isUserLoading, error: userError } = useUser();
    const navigate = useNavigate();

    const {
        executePayment,
        isLoading: isPaymentLoading,
        error: paymentError,
    } = useMakePayment();

    const [sourceBillId, setSourceBillId] = useState("");
    // USUNIĘTO: const [targetIban, setTargetIban] = useState("");
    const [amount, setAmount] = useState("");

    // --- Ustawienie domyślnego rachunku źródłowego ---
    useEffect(() => {
        if (userData && userData.bills && userData.bills.length > 0) {
            const defaultBill = userData.bills.find((bill) => bill.isDefault);
            if (defaultBill) {
                setSourceBillId(defaultBill.billId);
            } else {
                setSourceBillId(userData.bills[0].billId);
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

    // Walidacja kwoty
    const isAmountValid =
        amount &&
        parseFloat(amount) > 0 &&
        sourceBill &&
        parseFloat(amount) <= sourceBill.amount;

    // --- OBSŁUGA WYSYŁKI ---
    const handleSubmit = async () => {
        // USUNIĘTO sprawdzanie targetIban
        if (!sourceBillId || !amount) return;

        const srcBill = bills.find(
            (b) => b.billId.toString() === sourceBillId.toString()
        );

        if (!srcBill) {
            alert("Błąd: Nie znaleziono rachunku źródłowego.");
            return;
        }

        // Payload: Tylko konto źródłowe i kwota
        const paymentData = {
            bill_iban: srcBill.iban,
            amount: parseFloat(amount),
        };

        const result = await executePayment(paymentData);

        if (result) {
            alert(
                `SUKCES!\n\nPłatność wykonana.\nWysłano: ${amount} ${srcBill.currency}\nZ konta: ${srcBill.iban}`
            );
            navigate("/");
        } else {
            alert("BŁĄD!\n\nNie udało się wykonać płatności. Sprawdź konsolę.");
        }
    };

    return (
        <div className={styles.container}>
            <h3>Wykonaj Płatność</h3>
            {paymentError && (
                <div className={styles.errorBox}>Błąd: {paymentError}</div>
            )}

            {/* SEKCJA: Z RACHUNKU (Źródło) */}
            <div className={styles.section}>
                <label htmlFor="source-bill" className={styles.label}>
                    Wybierz rachunek:
                </label>
                <select
                    id="source-bill"
                    value={sourceBillId}
                    onChange={(e) => setSourceBillId(e.target.value)}
                    className={styles.select}
                    disabled={isPaymentLoading}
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
                    <br />
                    IBAN: {sourceBill?.iban}
                </small>
            </div>

            {/* USUNIĘTO SEKCJĘ ODBIORCY */}

            {/* SEKCJA: KWOTA */}
            <div className={styles.section}>
                <label htmlFor="amount" className={styles.label}>
                    Kwota płatności:
                </label>
                <input
                    id="amount"
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className={styles.input}
                    disabled={isPaymentLoading}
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
                disabled={!sourceBillId || !isAmountValid || isPaymentLoading}
                className={styles.button}
                onClick={handleSubmit}
            >
                {isPaymentLoading ? "Przetwarzanie..." : "Zatwierdź płatność"}
            </button>
        </div>
    );
};

export default TransferForm;
