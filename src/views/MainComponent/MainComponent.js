import React, { useEffect } from "react";
import Header from "../../Components/Sleton/Header/Header";
import Dashboard from "../../Components/Sleton/Dashboard/Dashboard";
import Sidebar from "../../Components/Sleton/sidebar/SideBar";
import Buttons from "../../Components/Sleton/TransactionsButtons/Buttons";
import { useUser } from "../../Context/UserContext";
import style from "./MainComponent.module.css";
import TransactionHistory from "../../Components/TransactionHistory/TransactionHistory";

const MainComponent = () => {
    // 1. Wyciągamy funkcję odświeżania z kontekstu
    const { refreshUserData } = useUser();

    // 2. Używamy useEffect, aby wywołać odświeżenie przy montowaniu tego komponentu
    useEffect(() => {
        // To wywoła pobranie danych z API w momencie, gdy MainComponent pojawi się na ekranie
        refreshUserData();
    }, [refreshUserData]); // Tablica zależności zapewnia, że useEffect nie wpadnie w pętlę (dzięki useCallback w Context)

    return (
        <>
            <Header />
            <div className={style.center}>
                <Sidebar />
                <div className={style.innerCenter}>
                    {/* Jeśli nadal chcesz, aby przyciski mogły wywołać odświeżenie po kliknięciu, przekazujesz prop dalej: */}
                    <Buttons onRefresh={refreshUserData} />
                    <Dashboard />

                    <TransactionHistory></TransactionHistory>
                </div>
            </div>
        </>
    );
};

export default MainComponent;
