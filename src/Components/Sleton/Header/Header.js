import React from "react";
// 1. Importujemy nasz hook z kontekstu (uważaj na ścieżkę!)
import { useUser } from "../../../Context/UserContext";
import myLogo from "../../../assets/OneBank.png";
import "./Header.css";

const Header = () => {
    // 2. Wyciągamy dane użytkownika z "chmury"
    const { userData } = useUser();

    // 3. Zabezpieczenie: jeśli dane jeszcze się nie pobrały, wyświetl "Ładowanie..." lub "Gość"
    // Zakładam, że Twoje API zwraca pole "name" lub "firstName" + "lastName"
    const displayName =
        userData?.name ||
        (userData?.firstName
            ? `${userData.firstName} ${userData.lastName}`
            : "Użytkownik");

    return (
        <div className="header">
            {/* --- LEWA STRONA: LOGO --- */}
            <div className="logo-container">
                {/* <span className="logo-text">bankMe</span> */}
                <img src={myLogo} alt="" />
            </div>

            {/* --- PRAWA STRONA: PROFIL UŻYTKOWNIKA --- */}
            <div className="user-container">
                {/* Placeholder na zdjęcie profilowe */}
                {/* <img
                    src="https://i.pravatar.cc/150?img=11"
                    alt="User Avatar"
                    className="user-avatar"
                /> */}
                <div className="accountIcon"></div>

                {/* 4. Tutaj wstawiamy zmienną zamiast tekstu "Kurt Gavin Lopez" */}
                <span className="user-name">{displayName}</span>
            </div>
        </div>
    );
};

export default Header;
