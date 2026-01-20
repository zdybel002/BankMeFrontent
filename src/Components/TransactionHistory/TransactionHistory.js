import React, { useState, useEffect } from "react";
import { useUser } from "../../Context/UserContext";
import useHistory from "../../Services/History Transactions/FetchHistotyTransactions";
import styles from "./TransactionHistory.module.css";

const TransactionHistory = () => {
    const { userData, isLoading: isUserLoading } = useUser();

    const {
        data,
        isLoading: historyLoading,
        error: historyError,
        fetchHistory,
    } = useHistory();

    const [page, setPage] = useState(0);
    const [size] = useState(5);

    const defaultBill = userData?.bills?.find((bill) => bill.isDefault);
    const userIban = defaultBill?.iban;

    useEffect(() => {
        if (userIban) {
            fetchHistory(userIban, page, size);
        }
    }, [userIban, page, size, fetchHistory]);

    const transactions = data?.content || [];
    const totalPages = data?.totalPages || 0;

    const handlePrevPage = () => {
        if (page > 0) setPage((prev) => prev - 1);
    };

    const handleNextPage = () => {
        if (totalPages === 0 || page < totalPages - 1) {
            setPage((prev) => prev + 1);
        }
    };

    if (isUserLoading)
        return <div className={styles.loading}>Ładowanie...</div>;
    if (!userData)
        return <div className={styles.error}>Brak danych użytkownika.</div>;
    if (!defaultBill)
        return <div className={styles.error}>Nie znaleziono rachunku.</div>;

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Ostatnie transakcje</h2>

            {historyError && (
                <div className={styles.error}>Błąd: {historyError}</div>
            )}

            {historyLoading ? (
                <div className={styles.loading}>Ładowanie historii...</div>
            ) : (
                <>
                    {transactions.length > 0 ? (
                        <div className={styles.list}>
                            {transactions.map((tx, index) => {
                                const isNegative = tx.amount < 0;
                                const amountClass = isNegative
                                    ? styles.amountNegative
                                    : styles.amountPositive;

                                return (
                                    <div
                                        key={tx.id || index}
                                        className={styles.item}
                                    >
                                        {/* LEWA STRONA: Opis i Data */}
                                        <div className={styles.info}>
                                            <span
                                                className={styles.description}
                                            >
                                                {tx.title ||
                                                    tx.description ||
                                                    "Transakcja"}
                                            </span>
                                            {/* Data jako mały tekst pomocniczy */}
                                            <span className={styles.date}>
                                                {new Date(
                                                    tx.date || tx.timestamp
                                                ).toLocaleDateString()}
                                            </span>
                                        </div>

                                        {/* PRAWA STRONA: Kwota */}
                                        <div
                                            className={`${styles.amount} ${amountClass}`}
                                        >
                                            {tx.amount > 0 ? "+" : ""}
                                            {tx.amount.toFixed(2)}{" "}
                                            {defaultBill.currency}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className={styles.empty}>
                            Brak transakcji do wyświetlenia.
                        </div>
                    )}

                    {/* PAGINACJA */}
                    {transactions.length > 0 && (
                        <div className={styles.pagination}>
                            <button
                                className={styles.pageButton}
                                onClick={handlePrevPage}
                                disabled={page === 0}
                            >
                                &lt;
                            </button>

                            <span className={styles.pageInfo}>
                                {page + 1} / {totalPages || 1}
                            </span>

                            <button
                                className={styles.pageButton}
                                onClick={handleNextPage}
                                disabled={
                                    totalPages > 0
                                        ? page >= totalPages - 1
                                        : transactions.length < size
                                }
                            >
                                &gt;
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default TransactionHistory;
