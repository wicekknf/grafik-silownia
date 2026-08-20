import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import "./HomePage.css"; // Importujemy style

const HomePage = () => {
    // Wyciągamy dodatkowo funkcję logout z naszego kontekstu
    const { credentials, userProfile, logout } = useContext(AuthContext);

    if (!userProfile) {
        return (
            <div className="home-container">
                <h1 className="loading-text">Ładowanie profilu...</h1>
            </div>
        );
    }

    return (
        <div className="home-container">
            <div className="home-card">
                <h1>Witaj, <span>{userProfile.name}</span></h1>
                <p>Gotowy na dzisiejszy trening?</p>
                
                {/* Kontener na przyciski, by łatwiej było nimi zarządzać w CSS */}
                <div className="home-actions">
                    {userProfile.role === "ADMIN" && (
                        <Link to="/admin" className="btn btn-primary">
                            Panel Administratora
                        </Link>
                    )}
                    
                    
                </div>
            </div>
        </div>
    );
};

export default HomePage;