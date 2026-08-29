import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import "./AdminUsersPage.css"; 

const AdminUsersPage = () => {
    const [users, setUsers] = useState([]);
    
    // NOWY STAN: Kontrola widoczności formularza
    const [showForm, setShowForm] = useState(false);
    
    const [formData, setFormData] = useState({
        name: "",
        lastName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        accountActive: true 
    });

    const { credentials } = useContext(AuthContext);

    // POBIERANIE LISTY (GET)
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get("http://localhost:8081/api/members", {
                    auth: { username: credentials.email, password: credentials.password },
                });
                setUsers(response.data);
            } catch (error) {
                console.error("Błąd podczas pobierania użytkowników:", error);
            }
        };
        if (credentials) fetchUsers();
    }, [credentials]);

    // DODAWANIE UŻYTKOWNIKA (POST)
    const handleAddUser = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Hasła nie są identyczne! Popraw błędy przed wysłaniem.");
            return;
        }

        if (formData.password.length < 6) {
            alert("Hasło musi mieć minimum 6 znaków.");
            return;
        }

        try {
            const payload = {
                name: formData.name,
                lastName: formData.lastName,
                email: formData.email,
                phone: formData.phone,
                password: formData.password,
                accountActive: formData.accountActive
            };

            const response = await axios.post("http://localhost:8081/api/members", payload);
            
            setUsers([...users, response.data]);
            
            setFormData({ 
                name: "", lastName: "", email: "", phone: "", 
                password: "", confirmPassword: "", accountActive: true 
            });
            
            // Automatyczne ukrycie formularza po udanym dodaniu
            setShowForm(false);
            alert("Użytkownik został pomyślnie dodany!");
        } catch (error) {
            console.error("Błąd podczas dodawania użytkownika:", error);
            alert(error.response?.data?.message || "Nie udało się dodać użytkownika. Sprawdź poprawność danych");
        }
    };

    // ZMIANA ROLI (PATCH)
    const handleChangeRole = async (userId, newRole) => {
        if (!window.confirm(`Czy na pewno chcesz zmienić rolę tego użytkownika na ${newRole}?`)) return;

        try {
            const response = await axios.patch(
                `http://localhost:8081/api/members/role/${userId}`,
                { role: newRole }, 
                { auth: { username: credentials.email, password: credentials.password } }
            );
            setUsers(users.map(user => user.id === userId ? response.data : user));
        } catch (error) {
            console.error("Błąd podczas zmiany roli:", error);
            alert("Nie udało się zmienić roli. Upewnij się, że masz odpowiednie uprawnienia.");
        }
    };

    // DEAKTYWACJA KONTA (DELETE)
    const handleDeactivate = async (userId, isActive) => {
        if (!isActive) return; 
        if (!window.confirm("Czy na pewno chcesz zablokować to konto?")) return;

        try {
            await axios.delete(`http://localhost:8081/api/members/${userId}`, {
                auth: { username: credentials.email, password: credentials.password }
            });
            setUsers(users.map(user => user.id === userId ? { ...user, accountActive: false } : user));
        } catch (error) {
            console.error("Błąd podczas deaktywacji konta:", error);
            alert("Nie udało się zablokować konta.");
        }
    };

    // AKTYWACJA KONTA (PATCH)
    const handleActivate = async (userId, isActive) => {
        if (isActive) return; 
        if (!window.confirm("Czy na pewno chcesz odblokować to konto?")) return;
        
        try {
            await axios.patch(`http://localhost:8081/api/members/activate/${userId}`, {}, {
                auth: { username: credentials.email, password: credentials.password }
            });
            setUsers(users.map(user => user.id === userId ? { ...user, accountActive: true } : user));
        } catch (error) {
            console.error("Błąd podczas aktywacji konta:", error);
            alert("Nie udało się odblokować konta.");
        }
    };

    // UNIWERSALNA OBSŁUGA INPUTÓW
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: value }));
    };

    const passwordsMatch = formData.password && formData.confirmPassword && formData.password === formData.confirmPassword;
    const passwordsMismatch = formData.confirmPassword && formData.password !== formData.confirmPassword;

    return (
        <div className="admin-container align-top">
            <div className="admin-content">
                <Link to="/admin" className="admin-back-link">
                    ⬅ Wróć do Panelu
                </Link>

                <div className="admin-header-flex">
                    <h1 className="admin-page-title">Zarządzanie użytkownikami</h1>
                    
                    {/* PRZYCISK ROZWIJANIA FORMULARZA */}
                    <button 
                        onClick={() => setShowForm(!showForm)} 
                        className="admin-submit-btn toggle-form-btn"
                    >
                        {showForm ? "Ukryj formularz" : "+ Dodaj użytkownika"}
                    </button>
                </div>

                {/* FORMULARZ DODAWANIA UŻYTKOWNIKA - RENDEROWANY WARUNKOWO */}
                {showForm && (
                    <form onSubmit={handleAddUser} className="admin-form-card admin-users-form slide-down">
                        <h2>Dodaj nowego użytkownika</h2>
                        <div className="form-grid">
                            <div className="input-group">
                                <label>Imię</label>
                                <input className="admin-input" type="text" name="name" value={formData.name} onChange={handleInputChange} required />
                            </div>
                            <div className="input-group">
                                <label>Nazwisko</label>
                                <input className="admin-input" type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} required />
                            </div>
                            <div className="input-group">
                                <label>Email</label>
                                <input className="admin-input" type="email" name="email" value={formData.email} onChange={handleInputChange} required />
                            </div>
                            <div className="input-group">
                                <label>Telefon</label>
                                <input className="admin-input" type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required />
                            </div>
                            <div className="input-group">
                                <label>Hasło (min. 6 znaków)</label>
                                <input className="admin-input" type="password" name="password" minLength="6" value={formData.password} onChange={handleInputChange} required />
                            </div>
                            <div className="input-group">
                                <label>Potwierdź hasło</label>
                                <input 
                                    className={`admin-input ${passwordsMismatch ? 'input-error-border' : ''}`} 
                                    type="password" 
                                    name="confirmPassword" 
                                    minLength="6" 
                                    value={formData.confirmPassword} 
                                    onChange={handleInputChange} 
                                    required 
                                />
                                {passwordsMismatch && <span className="validation-text error-text">Hasła nie są identyczne</span>}
                                {passwordsMatch && <span className="validation-text success-text">Hasła są zgodne</span>}
                            </div>
                        </div>
                        <button 
                            type="submit" 
                            className={`admin-submit-btn ${passwordsMismatch ? 'btn-disabled' : ''}`}
                            disabled={passwordsMismatch}
                        >
                            Utwórz konto
                        </button>
                    </form>
                )}

                {/* TABELA UŻYTKOWNIKÓW */}
                <div className="admin-list-card admin-users-card">
                    <h2>Zarejestrowani w systemie ({users.length})</h2>
                    
                    {users.length === 0 ? (
                        <p className="empty-state">Brak użytkowników w bazie.</p>
                    ) : (
                        <div className="admin-table-wrapper">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Imię i Nazwisko</th>
                                        <th>Email</th>
                                        <th>Rola</th>
                                        <th>Status</th>
                                        <th>Akcje</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user) => (
                                        <tr key={user.id} className="admin-table-row">
                                            <td>{user.id}</td>
                                            <td>{user.name} {user.lastName}</td>
                                            <td>{user.email}</td>
                                            
                                            <td>
                                                <select 
                                                    value={user.role} 
                                                    onChange={(e) => handleChangeRole(user.id, e.target.value)}
                                                    className={`admin-role-select role-${user.role.toLowerCase()}`}
                                                >
                                                    <option value="MEMBER">MEMBER</option>
                                                    <option value="TRAINER">TRAINER</option>
                                                    <option value="ADMIN">ADMIN</option>
                                                </select>
                                            </td>

                                            <td className={`status-badge ${user.accountActive ? 'status-active' : 'status-inactive'}`}>
                                                {user.accountActive ? "Aktywne" : "Nieaktywne"}
                                            </td>
                                            
                                            <td className="admin-actions-cell">
                                                {/* Renderowanie warunkowe przycisków aktywacji/dezaktywacji */}
                                                {user.accountActive ? (
                                                    <button 
                                                        onClick={() => handleDeactivate(user.id, user.accountActive)}
                                                        className="admin-delete-btn"
                                                    >
                                                        Zablokuj
                                                    </button>
                                                ) : (
                                                    <button 
                                                        onClick={() => handleActivate(user.id, user.accountActive)}
                                                        className="admin-active-btn"
                                                    >
                                                        Odblokuj
                                                    </button>
                                                )}

                                                <Link to={`/admin/users/${user.id}`}>
                                                    <button className="admin-submit-btn btn-small">
                                                        Szczegóły
                                                    </button>
                                                </Link>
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
    );
};

export default AdminUsersPage;