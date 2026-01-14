import Sidebar from "../../Components/Sleton/sidebar/SideBar";
import DepositForm from "../../Components/Transactions/DepositForm";
import Header from "../../Components/Sleton/Header/Header";

import style from "./DepositView.module.css";
const DepositView = () => {
    return (
        <>
            <Header />
            <div className={style.center}>
                {/* Sidebar zostaje po lewej */}
                <Sidebar />
                <div className={style.innerCenter}>
                    <DepositForm />
                </div>
            </div>
        </>
    );
};

export default DepositView;
