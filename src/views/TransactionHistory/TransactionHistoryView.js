import Header from "../../Components/Sleton/Header/Header";
import TransactionHistory from "../../Components/TransactionHistory/TransactionHistory";
import Sidebar from "../../Components/Sleton/sidebar/SideBar";

import styles from "./TransactionHistoryView.module.css";

const TransactionHistoryView = () => {
    return (
        <>
            <Header />
            <div className={styles.center}>
                <Sidebar />

                <div className={styles.innerCenter}>
                    <TransactionHistory></TransactionHistory>
                </div>
            </div>
        </>
    );
};

export default TransactionHistoryView;
