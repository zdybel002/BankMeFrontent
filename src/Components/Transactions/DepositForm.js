import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../Context/UserContext";
// ZMIANA 1: Import nowego hooka (zakładam ścieżkę, dostosuj jeśli plik leży gdzie indziej)
import useMakeDeposit from "../../Services/TransactionsFetch/useMakeDeposit";

import styles from "./PaymentForm.module.css";

const DepositForm = () => {
    const { userData, isLoading: isUserLoading, error: userError } = useUser();
    const navigate = useNavigate();

    // ZMIANA: Użycie hooka useMakeDeposit
    const {
        executeDeposit,
        isLoading: isDepositLoading,
        error: depositError,
    } = useMakeDeposit();

    // Zmieniono nazwę z sourceBillId na selectedBillId (bo to konto docelowe wpłaty)
    const [selectedBillId, setSelectedBillId] = useState("");
    const [amount, setAmount] = useState("");

    // --- Ustawienie domyślnego rachunku ---
    useEffect(() => {
        if (userData && userData.bills && userData.bills.length > 0) {
            const defaultBill = userData.bills.find((bill) => bill.isDefault);
            if (defaultBill) {
                setSelectedBillId(defaultBill.billId);
            } else {
                setSelectedBillId(userData.bills[0].billId);
            }
        }
    }, [userData]);

    if (isUserLoading) return <div>Ładowanie danych użytkownika...</div>;
    if (userError) return <div>Wystąpił błąd użytkownika: {userError}</div>;
    if (!userData || !userData.bills)
        return <div>Brak dostępnych rachunków.</div>;

    const bills = userData.bills;
    const selectedBill = bills.find(
        (b) => b.billId.toString() === selectedBillId.toString()
    );

    // Walidacja kwoty (Usunięto sprawdzanie salda, bo to wpłata)
    const isAmountValid = amount && parseFloat(amount) > 0 && selectedBill;

    // --- OBSŁUGA WYSYŁKI ---
    const handleSubmit = async () => {
        if (!selectedBillId || !amount) return;

        const targetBill = bills.find(
            (b) => b.billId.toString() === selectedBillId.toString()
        );

        if (!targetBill) {
            alert("Błąd: Nie znaleziono rachunku docelowego.");
            return;
        }

        // Payload: Konto na które wpłacamy i kwota
        const depositData = {
            bill_iban: targetBill.iban,
            amount: parseFloat(amount),
        };

        // ZMIANA: Wywołanie funkcji executeDeposit
        const result = await executeDeposit(depositData);

        if (result) {
            alert(
                `SUKCES!\n\nWpłata wykonana pomyślnie.\nWpłacono: ${amount} ${targetBill.currency}\nNa konto: ${targetBill.iban}`
            );
            navigate("/");
        } else {
            // Error jest obsłużony w hooku i wyświetlony w UI, ale alert dodatkowo informuje
            alert(
                "BŁĄD!\n\nNie udało się wykonać wpłaty. Sprawdź komunikat błędu."
            );
        }
    };

    return (
        <div className={styles.container}>
            <h3>Wpłać Środki</h3>

            {/* Wyświetlanie błędu z hooka depozytu */}
            {depositError && (
                <div className={styles.errorBox}>Błąd: {depositError}</div>
            )}

            {/* SEKCJA: WYBÓR KONTA (Docelowego) */}
            <div className={styles.section}>
                <label htmlFor="target-bill" className={styles.label}>
                    Wybierz rachunek docelowy:
                </label>
                <select
                    id="target-bill"
                    value={selectedBillId}
                    onChange={(e) => setSelectedBillId(e.target.value)}
                    className={styles.select}
                    disabled={isDepositLoading}
                >
                    {bills.map((bill) => (
                        <option key={bill.billId} value={bill.billId}>
                            {bill.currency} - {bill.amount.toFixed(2)} (...
                            {bill.iban.slice(-4)})
                        </option>
                    ))}
                </select>
                <small className={styles.details}>
                    Obecne saldo:{" "}
                    {selectedBill
                        ? `${selectedBill.amount.toFixed(2)} ${
                              selectedBill.currency
                          }`
                        : "0.00"}
                    <br />
                    IBAN: {selectedBill?.iban}
                </small>
            </div>

            {/* SEKCJA: KWOTA */}
            <div className={styles.section}>
                <label htmlFor="amount" className={styles.label}>
                    Kwota wpłaty:
                </label>
                <input
                    id="amount"
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className={styles.input}
                    disabled={isDepositLoading}
                />
            </div>

            <button
                disabled={!selectedBillId || !isAmountValid || isDepositLoading}
                className={styles.button}
                onClick={handleSubmit}
            >
                {isDepositLoading ? "Przetwarzanie..." : "Zatwierdź wpłatę"}
            </button>
        </div>
    );
};

export default DepositForm;
