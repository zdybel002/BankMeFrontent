import BillSelector from "../Components/Kantor/BillSelector";
import Sidebar from "../Components/Sleton/sidebar/SideBar";
import Header from "../Components/Sleton/Header/Header";

import style from "./MoneyExange.module.css";

const MoneyExange = () => {
    return (
        <>
            <Header />
            <div className={style.center}>
                <Sidebar />

                <div className={style.innerCenter}>
                    <BillSelector></BillSelector>
                </div>
            </div>
        </>
    );
};

export default MoneyExange;
