import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
} from "react";

// 1. Ustawiamy poprawny adres URL (taki jak w Twoim hooku)
const ACCOUNTS_URL = "http://localhost:8080/accounts";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    // Trzymamy stan danych użytkownika/konta
    const [userData, setUserData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // 2. Funkcja pobierająca dane (logika przeniesiona z useUserAccounts)
    const fetchUserData = useCallback(async () => {
        const userId = localStorage.getItem("userId");

        // Jeśli brak ID, przerywamy (ale ustawiamy loading na false)
        if (!userId) {
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            // Fetch z endpointu /accounts/
            const response = await fetch(`${ACCOUNTS_URL}/${userId}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                throw new Error(
                    `Błąd pobierania konta: ${response.statusText}`
                );
            }

            const data = await response.json();

            // Zapisujemy otrzymane dane (Bills, Balance, Name itp.) w stanie globalnym
            setUserData(data);
            console.log("Dane pobrane do kontekstu:", data);
        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // 3. Automatyczne pobranie przy starcie aplikacji
    useEffect(() => {
        fetchUserData();
    }, [fetchUserData]);

    return (
        <UserContext.Provider
            value={{
                userData, // Tu są teraz dane z endpointu /accounts
                isLoading,
                error,
                refreshUserData: fetchUserData, // Funkcja do ręcznego odświeżania (np. po przelewie)
            }}
        >
            {children}
        </UserContext.Provider>
    );
};

// Hook pomocniczy
export const useUser = () => useContext(UserContext);
