import BillSelector from "./BillSelector";
import Sidebar from "../Sleton/sidebar/SideBar";
import Header from "../Sleton/Header/Header";

import style from "./MoneyExange.module.css";

const MoneyExange = () => {
    return (
        <>
            <Header />
            <div className={style.center}>
                <Sidebar />
                <BillSelector></BillSelector>
            </div>
        </>
    );
};

export default MoneyExange;
