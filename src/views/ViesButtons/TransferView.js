import Header from "../../Components/Sleton/Header/Header";
import Sidebar from "../../Components/Sleton/sidebar/SideBar";
import TransferForm from "../../Components/Transfer/TransferForm";

import styles from "./TransferView.module.css";

const TransferView = () => {
    return (
        <>
            <Header />
            <div className={styles.center}>
                {/* Sidebar zostaje po lewej */}
                <Sidebar />
                <div className={styles.innerCenter}>
                    <TransferForm />
                </div>
            </div>
        </>
    );
};

export default TransferView;
