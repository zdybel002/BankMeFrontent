import React from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";
import Login from "../Components/Auth/Login";
import Register from "../Components/Auth/Register";
import Dashboard from "../Components/Sleton/Dashboard/Dashboard";
import DepositView from "../views/ViesButtons/DepositView";
import PaymentView from "../views/ViesButtons/PaymentView";
import MainComponent from "../views/MainComponent/MainComponent";
import MoneyExange from "../views/MoneyExange";
import TransferView from "../views/ViesButtons/TransferView";
import TransactionHistoryView from "../views/TransactionHistory/TransactionHistoryView.js";

const ProtectedRoute = ({ children }) => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
        return <Navigate to="/login" replace />;
    }
    return children;
};

const RootRouter = () => {
    return (
        <Router>
            <Routes>
                {/* --- Ścieżki PUBLICZNE --- */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* --- Ścieżki CHRONIONE --- */}

                {/* ZMIANA TUTAJ: Główna ścieżka "/" ładuje MainComponent */}
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <MainComponent />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="transactions"
                    element={
                        <ProtectedRoute>
                            <TransactionHistoryView />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/deposit"
                    element={
                        <ProtectedRoute>
                            <DepositView />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/payment"
                    element={
                        <ProtectedRoute>
                            <PaymentView />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/transfer"
                    element={
                        <ProtectedRoute>
                            <TransferView></TransferView>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/kantor"
                    element={
                        <ProtectedRoute>
                            <MoneyExange />
                        </ProtectedRoute>
                    }
                />

                {/* ZMIANA: Przekierowanie na "/" zamiast na "/login" */}
                {/* Dzięki temu, jeśli ktoś jest zalogowany, zobaczy stronę główną. */}
                {/* Jeśli nie jest zalogowany, ProtectedRoute w "/" i tak wyrzuci go do logowania */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </Router>
    );
};

export default RootRouter;
