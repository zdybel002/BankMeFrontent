import Sidebar from "../../Components/Sleton/sidebar/SideBar";
import PaymentForm from "../../Components/Transactions/PaymentForm";

import style from "./PaymentView.module.css";
import Header from "../../Components/Sleton/Header/Header";

const PaymentView = () => {
    return (
        <>
            <Header />
            <div className={style.center}>
                {/* Sidebar zostaje po lewej */}
                <Sidebar />
                <div className={style.innerCenter}>
                    <PaymentForm />
                </div>
            </div>
        </>
    );
};

export default PaymentView;
