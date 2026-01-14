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
import BillCarousel from "../Components/Practice/uzywam/BillCarousel";
import MakeDeposit from "../Components/Transactions/DepositForm";
import MakePayment from "../Components/Transactions/PaymentForm";
import MainComponent from "../Components/Sleton/MainComponent/MainComponent";
import MoneyExange from "../Components/Kantor/MoneyExange";
import TransferSelector from "../Components/Transfer/TransferForm";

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
                    path="/account"
                    element={
                        <ProtectedRoute>
                            <BillCarousel />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/deposit"
                    element={
                        <ProtectedRoute>
                            <MakeDeposit />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/payment"
                    element={
                        <ProtectedRoute>
                            <MakePayment />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/transfer"
                    element={
                        <ProtectedRoute>
                            <TransferSelector></TransferSelector>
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
