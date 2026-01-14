import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useLogin from "../../Services/logowanie/useLogin";
// 1. IMPORTUJEMY CONTEXT
import { useUser } from "../../Context/UserContext";
import style from "./Login.module.css";

const Login = () => {
    const navigate = useNavigate();
    const { login, isLoading, error } = useLogin();

    // 2. WYCIĄGAMY FUNKCJĘ ODŚWIEŻANIA Z CONTEXTU
    const { refreshUserData } = useUser();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const daneLogowania = {
            email: email,
            password: password,
        };

        try {
            const userData = await login(daneLogowania);

            if (userData) {
                console.log("Otrzymane dane:", userData);

                const id = userData.accountId;

                if (id) {
                    localStorage.setItem("userId", id);
                    console.log("Zapisano ID:", id);

                    // 3. TUTAJ WYWOŁUJEMY ODŚWIEŻENIE DANYCH
                    // Czekamy aż dane się pobiorą, zanim zmienimy stronę
                    await refreshUserData();

                    navigate("/");
                } else {
                    console.error("Błąd: Backend nie zwrócił accountId!");
                }
            }
        } catch (err) {
            console.error("Błąd logowania:", err);
        }
    };

    return (
        <div className={style.container}>
            <h2 className={style.heading}>Logowanie</h2>

            {error && <p className={style.error}>{error}</p>}

            <form onSubmit={handleSubmit} className={style.form}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={style.input}
                    required
                />

                <input
                    type="password"
                    placeholder="Hasło"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={style.input}
                    required
                />

                <button
                    type="submit"
                    disabled={isLoading}
                    className={style.button}
                >
                    {isLoading ? "Logowanie..." : "Zaloguj"}
                </button>
            </form>

            <div className={style.footer}>
                <span>Nie masz konta? </span>
                <Link to="/register" className={style.link}>
                    Zarejestruj się
                </Link>
            </div>
        </div>
    );
};

export default Login;
