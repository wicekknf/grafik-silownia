import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import "./AdminUserDetailsPage.css"; // Zwykły import CSS

const AdminUserDetailsPage = () => {
    const { id } = useParams();
    const { credentials } = useContext(AuthContext);

    const [user, setUser] = useState(null);
    const [memberships, setMemberships] = useState([]);
    const [showMembershipForm, setShowMembershipForm] = useState(false);
    
    const [membershipData, setMembershipData] = useState({
        typeOfMembership: "OPEN",
        expirationDate: ""
    });

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const usersResponse = await axios.get("http://localhost:8081/api/members", {
                    auth: { username: credentials.email, password: credentials.password }
                });
                const currentUser = usersResponse.data.find(u => u.id === parseInt(id));
                setUser(currentUser);

                const membershipsResponse = await axios.get("http://localhost:8081/api/memberships", {
                    auth: { username: credentials.email, password: credentials.password }
                });
                const userMemberships = membershipsResponse.data.filter(m => m.member && m.member.id === parseInt(id));
                setMemberships(userMemberships);
            } catch (error) {
                console.error("Błąd podczas pobierania szczegółów:", error);
            }
        };

        if (credentials) fetchUserData();
    }, [id, credentials]);

    const handleAddMembership = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                typeOfMembership: membershipData.typeOfMembership,
                expirationDate: membershipData.expirationDate,
                member: { id: parseInt(id) }
            };

            const response = await axios.post("http://localhost:8081/api/memberships", payload, {
                auth: { username: credentials.email, password: credentials.password }
            });

            setMemberships([...memberships, response.data]);
            setMembershipData({ typeOfMembership: "OPEN", expirationDate: "" });
            setShowMembershipForm(false);
            alert("Karnet został pomyślnie przypisany!");
        } catch (error) {
            console.error("Błąd podczas dodawania karnetu:", error);
            alert("Nie udało się przypisać karnetu.");
        }
    };

    const handleDeactivateMembership = async (membershipId) => {
        if (!window.confirm("Czy na pewno chcesz anulować (dezaktywować) ten karnet?")) return;

        try {
            await axios.delete(`http://localhost:8081/api/memberships/${membershipId}`, {
                auth: { username: credentials.email, password: credentials.password }
            });
            setMemberships(memberships.map(m => m.id === membershipId ? { ...m, active: false } : m));
        } catch (error) {
            console.error("Błąd podczas deaktywacji karnetu:", error);
            alert("Nie udało się anulować karnetu.");
        }
    };

    if (!user) return (
        <div className="admin-user-details-scope">
            <div className="admin-container align-top">
                <div className="admin-content"><p>Ładowanie danych klienta...</p></div>
            </div>
        </div>
    );

    return (
        /* GŁÓWNY WRAPPER IZOLUJĄCY STYLE */
        <div className="admin-user-details-scope">
            <div className="admin-container align-top">
                <div className="admin-content">
                    <Link to="/admin/users" className="admin-back-link">
                        ⬅ Wróć do listy użytkowników
                    </Link>

                    <h1 className="admin-page-title">Szczegóły klienta: {user.name} {user.lastName}</h1>
                    
                    <div className="admin-list-card" style={{ marginBottom: '20px' }}>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Telefon:</strong> {user.phone}</p>
                        <p><strong>Saldo konta:</strong> {user.accountBalance} PLN</p>
                        <p><strong>Status konta:</strong> {user.accountActive ? "Aktywne" : "Zablokowane"}</p>
                    </div>

                    <div className="admin-header-flex">
                        <h2>Historia karnetów ({memberships.length})</h2>
                        <button 
                            onClick={() => setShowMembershipForm(!showMembershipForm)} 
                            className="admin-submit-btn toggle-form-btn"
                        >
                            {showMembershipForm ? "Ukryj formularz" : "+ Dodaj karnet"}
                        </button>
                    </div>

                    {showMembershipForm && (
                        <form onSubmit={handleAddMembership} className="admin-form-card slide-down" style={{ marginBottom: '20px' }}>
                            <div className="form-grid">
                                <div className="input-group">
                                    <label>Typ karnetu</label>
                                    <select 
                                        className="admin-input"
                                        value={membershipData.typeOfMembership}
                                        onChange={(e) => setMembershipData({ ...membershipData, typeOfMembership: e.target.value })}
                                    >
                                        <option value="OPEN">OPEN</option>
                                        <option value="STUDENT">STUDENT</option>
                                        <option value="MORNING">MORNING</option>
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label>Data ważności</label>
                                    <input 
                                        className="admin-input" 
                                        type="date" 
                                        value={membershipData.expirationDate} 
                                        onChange={(e) => setMembershipData({ ...membershipData, expirationDate: e.target.value })} 
                                        required 
                                    />
                                </div>
                            </div>
                            <button type="submit" className="admin-submit-btn">Zapisz karnet</button>
                        </form>
                    )}

                    <div className="admin-list-card">
                        {memberships.length === 0 ? (
                            <p className="empty-state">Ten użytkownik nie posiada żadnych karnetów w systemie.</p>
                        ) : (
                            <div className="admin-table-wrapper">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Typ</th>
                                            <th>Data Ważności</th>
                                            <th>Status</th>
                                            <th>Akcje</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {memberships.map((membership) => (
                                            <tr key={membership.id} className="admin-table-row">
                                                <td>{membership.id}</td>
                                                <td>{membership.typeOfMembership}</td>
                                                <td>{membership.expirationDate}</td>
                                                <td>
                                                    <span className={`status-badge ${membership.active ? 'status-active' : 'status-inactive'}`}>
                                                        {membership.active ? "Aktywny" : "Anulowany"}
                                                    </span>
                                                </td>
                                                <td className="admin-actions-cell">
                                                    {membership.active && (
                                                        <button 
                                                            onClick={() => handleDeactivateMembership(membership.id)}
                                                            className="admin-delete-btn"
                                                        >
                                                            Anuluj
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminUserDetailsPage;