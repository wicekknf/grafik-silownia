import {useContext} from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const ProtectRoute = ({ children }) => {
    const { credentials } = useContext(AuthContext);
    
    if (!credentials) {
        // Jeśli użytkownik nie jest zalogowany, przekierowujemy go na stronę logowania.
        return <Navigate to = '/login' />;
    };

    

    return children;
};

export default ProtectRoute;
