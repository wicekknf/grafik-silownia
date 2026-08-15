import {useContext} from "react";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

const Navbar = () => {
    const{credentials, logout} = useContext(AuthContext);
    return (
        
        <nav className="navbar">
            <h1>Grafik siłowni</h1>
            {credentials && (<><p>Zalogowany: {credentials.email} </p><button onClick={logout}>Wyloguj</button></>) }
        </nav>
           
    );
}

export default Navbar;