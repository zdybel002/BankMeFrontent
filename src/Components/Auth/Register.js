import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useRegister from "../../Services/logowanie/fetchAccountsByUserId";
import style from "./Login.module.css"; // Używamy tych samych stylów co przy logowaniu

const Register = () => {
    const navigate = useNavigate();

    // Pobieramy funkcję rejestracji i stany (ładowanie, błąd) z naszego hooka
    const { register, isLoading, error } = useRegister();

    // 1. Proste stany - każdy w osobnej "szufladce"
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // 2. Funkcja uruchamiana po kliknięciu "Zarejestruj się"
    const handleSubmit = async (e) => {
        e.preventDefault(); // Ważne: Zatrzymuje przeładowanie strony

        // Pakujemy dane z trzech zmiennych do jednego obiektu
        const daneRejestracji = {
            name: name,
            email: email,
            password: password,
        };

        // Wysyłamy dane do serwera (czekamy na odpowiedź - await)
        const success = await register(daneRejestracji);

        // Jeśli rejestracja się udała (success jest true)
        if (success) {
            alert("Rejestracja udana! Możesz się teraz zalogować.");
            navigate("/login"); // Przenosimy użytkownika do ekranu logowania
        }
    };

    return (
        <div className={style.container}>
            <h2 className={style.heading}>Rejestracja</h2>

            {/* Wyświetl błąd na czerwono tylko jeśli jakiś wystąpił */}
            {error && <p className={style.error}>{error}</p>}

            <form onSubmit={handleSubmit} className={style.form}>
                {/* --- Pole Imię --- */}
                <input
                    type="text"
                    placeholder="Imię (np. Walera)"
                    value={name}
                    // Jak ktoś pisze, wstawiamy tekst do zmiennej 'name'
                    onChange={(e) => setName(e.target.value)}
                    className={style.input}
                    required
                />

                {/* --- Pole Email --- */}
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    // Jak ktoś pisze, wstawiamy tekst do zmiennej 'email'
                    onChange={(e) => setEmail(e.target.value)}
                    className={style.input}
                    required
                />

                {/* --- Pole Hasło --- */}
                <input
                    type="password"
                    placeholder="Hasło"
                    value={password}
                    // Jak ktoś pisze, wstawiamy tekst do zmiennej 'password'
                    onChange={(e) => setPassword(e.target.value)}
                    className={style.input}
                    required
                />

                {/* Przycisk wysyłania formularza */}
                <button
                    type="submit"
                    disabled={isLoading} // Zablokuj przycisk, gdy trwa wysyłanie
                    className={style.button}
                >
                    {/* Zmień napis na przycisku w zależności od sytuacji */}
                    {isLoading ? "Rejestrowanie..." : "Zarejestruj się"}
                </button>
            </form>

            {/* Przycisk powrotu do logowania (pod formularzem) */}
            <button
                onClick={() => navigate("/login")}
                className={style.navButton}
            >
                Masz już konto? Zaloguj się
            </button>
        </div>
    );
};

export default Register;
