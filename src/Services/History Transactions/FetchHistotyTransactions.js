import { useState, useCallback } from "react"; // 1. Importujemy useCallback

const useHistory = () => {
    const [data, setData] = useState(null);

    // 2. Owijamy całą funkcję w useCallback
    const fetchHistory = useCallback(
        async (ibanParam, pageParam, sizeParam) => {
            try {
                const response = await fetch(
                    "http://localhost:8080/api/history/fetch",
                    {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            iban: ibanParam,
                            page: pageParam,
                            size: sizeParam,
                        }),
                    }
                );

                if (!response.ok) throw new Error("Błąd pobierania");
                const result = await response.json();

                setData(result);
                console.log(
                    `Pobrano: ${ibanParam}, strona: ${pageParam}`,
                    result
                );
            } catch (error) {
                console.error(error);
            }
        },
        []
    ); // 3. Pusta tablica zależności - funkcja tworzy się tylko raz

    return { data, fetchHistory };
};

export default useHistory;
