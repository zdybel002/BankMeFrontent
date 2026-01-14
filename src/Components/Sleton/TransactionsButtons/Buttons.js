import React from "react";
import { Link } from "react-router-dom";
// Pamiętaj, aby ścieżka do Twojego pliku CSS była poprawna:
import style from "./Buttons.module.css";

const Button = () => {
    return (
        <div className={style.actionsContainer}>
            <Link to="/payment" className={style.actionBtn}>
                Pay
            </Link>
            <Link to="/deposit" className={style.actionBtn}>
                Deposit
            </Link>
            <Link to="/transfer" className={style.actionBtn}>
                Transfer
            </Link>
            <Link to="/transfer" className={style.actionBtn}></Link>
        </div>
    );
};

export default Button;

// {
//     /* --- PRZYCISKI AKCJI (Poprawione linkowanie) --- */
// }
