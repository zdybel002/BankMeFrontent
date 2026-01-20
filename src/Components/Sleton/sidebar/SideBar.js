import React from "react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };
    return (
        <div className="sidebar">
            {/* --- GŁÓWNE MENU --- */}
            <div className="menu-list">
                <NavLink to="/" className="menu-item">
                    <span className="label">Strona Główna</span>
                </NavLink>

                <NavLink to="/kantor" className="menu-item">
                    <span className="label">Kantor</span>
                </NavLink>

                {/* <NavLink to="/wallet" className="menu-item">
                    <span className="label">Wallet</span>
                </NavLink> */}

                <NavLink to="/transactions" className="menu-item">
                    <span className="label">Transactions</span>
                </NavLink>

                {/* <NavLink to="/statistics" className="menu-item">
                    <span className="label">Statistics</span>
                </NavLink> */}

                {/* <NavLink to="/settings" className="menu-item">
                    <span className="label">Settings</span>
                </NavLink> */}
            </div>

            {/* --- DOLNA SEKCJA --- */}
            <div className="bottom-menu">
                {/* <NavLink to="/referral" className="menu-item">
                    <span className="label">Referral</span>
                </NavLink> */}

                {/* Wyloguj wygląda teraz tak samo jak inne elementy menu */}
                <div className="menu-item logout-item" onClick={handleLogout}>
                    <span className="label">Wyloguj</span>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
