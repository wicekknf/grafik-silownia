import { Link } from "react-router-dom";
import "./AdminDashboardPage.css";

const AdminDashboardPage = () => {
    return (
        <div className="admin-container">
            <div className="admin-card">
                
                {/* PRZYCISK POWROTU */}
                <div style={{ marginBottom: "20px", textAlign: "left" }}>
                    <Link to="/" className="admin-back-link">
                        ⬅ Wróć do Strony Głównej
                    </Link>
                </div>

                <h1>Zarządzanie administracyjne</h1>
                <p className="admin-subtitle">Wybierz moduł, którym chcesz zarządzać</p>
                <nav className="admin-nav-grid">
                    <Link to="/admin/rooms" className="admin-tile">🏢 Zarządzaj salami</Link>
                    <Link to="/admin/users" className="admin-tile">👥 Zarządzaj użytkownikami</Link>
                    <Link to="/admin/classes" className="admin-tile">📅 Zarządzaj zajęciami</Link>
                </nav>
            </div>
        </div>
    );
};

export default AdminDashboardPage;