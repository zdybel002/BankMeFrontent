import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../Context/UserContext";
import useTransferMoney from "../../Services/TransactionsFetch/useTransferMoney"; // <-- Import nowego hooka
import styles from "./TransferSelector.module.css"; // Zakładam, że style są te same co w kantorze

const TransferForm = () => {
    const { userData, isLoading: isUserLoading, error: userError } = useUser();
    const navigate = useNavigate();

    // Użycie nowego hooka do przelewów
    const { executeTransfer, isLoading: isTransferLoading } =
        useTransferMoney();

    const [sourceBillId, setSourceBillId] = useState(""); // ID wybranego rachunku źródłowego
    const [targetIban, setTargetIban] = useState(""); // IBAN docelowy (wpisywany ręcznie)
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
        if (!sourceBillId || !targetIban || !amount) return;

        // Znajdujemy pełny obiekt rachunku, aby wyciągnąć jego IBAN
        const srcBill = bills.find(
            (b) => b.billId.toString() === sourceBillId.toString()
        );

        if (!srcBill) {
            alert("Błąd: Nie znaleziono rachunku źródłowego.");
            return;
        }

        // Przygotowanie danych zgodnie z Twoim JSON-em
        const transferData = {
            iban_id_from: srcBill.iban, // Pobieramy IBAN z obiektu rachunku
            iban_id_to: targetIban, // Wpisany ręcznie IBAN
            amount: parseFloat(amount),
        };

        const result = await executeTransfer(transferData);

        if (result && result.success) {
            alert(
                `SUKCES!\n\nPrzelew zlecony.\nWysłano: ${amount} ${srcBill.currency}\nNa konto: ${targetIban}`
            );
            navigate("/"); // Powrót na główną
        } else {
            alert(
                `BŁĄD!\n\n${result?.error || "Nie udało się wykonać przelewu."}`
            );
        }
    };

    return (
        <div className={styles.container}>
            <h3>Wykonaj Przelew</h3>
            <p>
                Właściciel: <strong>{userData.name}</strong>
            </p>

            {/* SEKCJA 1: Z RACHUNKU (Źródło) */}
            <div className={styles.section}>
                <label htmlFor="source-bill" className={styles.label}>
                    Z rachunku:
                </label>
                <select
                    id="source-bill"
                    value={sourceBillId}
                    onChange={(e) => setSourceBillId(e.target.value)}
                    className={styles.select}
                    disabled={isTransferLoading}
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
                    Twój IBAN: {sourceBill?.iban}
                </small>
            </div>

            {/* SEKCJA 2: NA RACHUNEK (Cel - Input tekstowy) */}
            <div className={styles.section}>
                <label htmlFor="target-iban" className={styles.label}>
                    Numer konta odbiorcy (IBAN):
                </label>
                <input
                    id="target-iban"
                    type="text"
                    placeholder="PL..."
                    value={targetIban}
                    onChange={(e) => setTargetIban(e.target.value)}
                    className={styles.input}
                    disabled={isTransferLoading}
                />
                <small className={styles.details}>
                    Wpisz pełny numer konta odbiorcy.
                </small>
            </div>

            {/* SEKCJA 3: KWOTA */}
            <div className={styles.section}>
                <label htmlFor="amount" className={styles.label}>
                    Kwota przelewu:
                </label>
                <input
                    id="amount"
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className={styles.input}
                    disabled={isTransferLoading}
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
                    !targetIban ||
                    targetIban.length < 5 || // Proste zabezpieczenie długości IBAN
                    !isAmountValid ||
                    isTransferLoading
                }
                className={styles.button}
                onClick={handleSubmit}
            >
                {isTransferLoading ? "Przetwarzanie..." : "Wyślij przelew"}
            </button>
        </div>
    );
};

export default TransferForm;
