import React from "react";

import RootRouter from "./Root/RootRouter";
import { UserProvider } from "./Context/UserContext"; // Importuj Provider
const App = () => {
    return (
        <UserProvider>
            <RootRouter />
        </UserProvider>
    );
};

export default App;
