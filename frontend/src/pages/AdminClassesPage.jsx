import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import "./AdminClassesPage.css"; // Odkomentuj, gdy będziesz gotowy na własne style

const AdminClassesPage = () => {
    const { credentials } = useContext(AuthContext);

    // 1. STANY ZASOBÓW
    const [classes, setClasses] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [trainers, setTrainers] = useState([]);
    const [showForm, setShowForm] = useState(false);

    // NOWOŚĆ: Stan śledzący, czy jesteśmy w trybie edycji (przechowuje ID modyfikowanych zajęć)
    const [editingClassId, setEditingClassId] = useState(null);

    // 2. STAN FORMULARZA
    const [formData, setFormData] = useState({
        nameClass: "",
        durationInMinutes: 60,
        maxParticipants: 20,
        startTime: "",
        trainerId: "",
        roomId: ""
    });

    // 3. POBIERANIE DANYCH
    useEffect(() => {
        const fetchData = async () => {
            try {
                const config = {
                    auth: { username: credentials.email, password: credentials.password }
                };

                const [classesRes, roomsRes, membersRes] = await Promise.all([
                    axios.get("http://localhost:8081/api/classes", config),
                    axios.get("http://localhost:8081/api/rooms", config),
                    axios.get("http://localhost:8081/api/members", config)
                ]);

                setClasses(classesRes.data);
                setRooms(roomsRes.data);
                setTrainers(membersRes.data.filter(user => user.role === "TRAINER"));
            } catch (error) {
                console.error("Błąd podczas pobierania danych:", error);
            }
        };

        if (credentials) fetchData();
    }, [credentials]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // NOWOŚĆ: Funkcja zasilająca formularz danymi z wybranego wiersza
    const handleEditClick = (classObj) => {
        // HTMLowy input datetime-local nie przyjmuje strefy czasowej 'Z' ani pełnych sekund.
        // Ucinamy ciąg znaków (np. 2026-10-10T10:00:00Z -> 2026-10-10T10:00)
        const formattedTime = classObj.startTime ? classObj.startTime.substring(0, 16) : "";

        setFormData({
            nameClass: classObj.nameClass,
            durationInMinutes: classObj.durationInMinutes,
            maxParticipants: classObj.maxParticipants,
            startTime: formattedTime,
            trainerId: classObj.trainer ? classObj.trainer.id : "",
            roomId: classObj.fitnessRoom ? classObj.fitnessRoom.id : ""
        });
        
        setEditingClassId(classObj.id);
        setShowForm(true);
    };

    //  Funkcja resetująca stan formularza
    const resetForm = () => {
        setFormData({
            nameClass: "", durationInMinutes: 60, maxParticipants: 20, 
            startTime: "", trainerId: "", roomId: ""
        });
        setEditingClassId(null);
        setShowForm(false);
    };

    // 4. UNIWERSALNA WYSYŁKA FORMULARZA (POST / PATCH)
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const isoStartTime = new Date(formData.startTime).toISOString();
            const payload = {
                nameClass: formData.nameClass,
                durationInMinutes: parseInt(formData.durationInMinutes),
                maxParticipants: parseInt(formData.maxParticipants),
                startTime: isoStartTime,
                trainer: { id: parseInt(formData.trainerId) },
                fitnessRoom: { id: parseInt(formData.roomId) }
            };

            const config = { auth: { username: credentials.email, password: credentials.password } };

            if (editingClassId) {
                // Ścieżka dla EDYCJI (PATCH)
                const response = await axios.patch(
                    `http://localhost:8081/api/classes/${editingClassId}`,
                    payload,
                    config
                );
                // Wyszukujemy i podmieniamy zmodyfikowany obiekt w lokalnym stanie
                setClasses(classes.map(c => c.id === editingClassId ? response.data : c));
                alert("Zajęcia zostały zaktualizowane!");
            } else {
                // Ścieżka dla DODAWANIA (POST)
                const response = await axios.post(
                    "http://localhost:8081/api/classes",
                    payload,
                    config
                );
                setClasses([...classes, response.data]);
                alert("Zajęcia zostały zaplanowane!");
            }

            resetForm();
        } catch (error) {
            console.error("Błąd podczas zapisywania zajęć:", error);
            alert(error.response?.data?.message || "Nie udało się zapisać zajęć.");
        }
    };

    // 5. ODWOŁYWANIE ZAJĘĆ (DELETE)
    const handleDeactivateClass = async (id) => {
        if (!window.confirm("Czy na pewno chcesz odwołać te zajęcia? Operacji nie można cofnąć.")) {
            return;
        }

        try {
            await axios.delete(`http://localhost:8081/api/classes/${id}`, {
                auth: { username: credentials.email, password: credentials.password }
            });

            setClasses(classes.map(c => 
                c.id === id ? { ...c, activeClass: false } : c
            ));
        } catch (error) {
            console.error("Błąd podczas odwoływania zajęć:", error);
            alert("Nie udało się odwołać zajęć. Sprawdź konsolę.");
        }
    };

    return (
        <div className="classes-page">
            <div className="classes-page__content">
                <header className="classes-page__header">
                    <Link to="/admin" className="btn-back-link">
                        ⬅ Wróć do Panelu
                    </Link>
                    <h1 className="classes-page__title">Zarządzanie Zajęciami</h1>
                    <button 
                        onClick={() => {
                            if (showForm) {
                                resetForm();
                            } else {
                                setShowForm(true);
                            }
                        }} 
                        className="btn btn--primary"
                    >
                        {showForm ? "Ukryj formularz" : "+ Zaplanuj zajęcia"}
                    </button>
                </header>

                {showForm && (
                    <section className="classes-page__form-section">
                        <form onSubmit={handleSubmit} className="form">
                            <div className="form__grid">
                                <div className="form__group">
                                    <label className="form__label">Nazwa zajęć</label>
                                    <input className="form__input" type="text" name="nameClass" value={formData.nameClass} onChange={handleInputChange} required />
                                </div>
                                <div className="form__group">
                                    <label className="form__label">Czas trwania (min)</label>
                                    <input className="form__input" type="number" min="20" name="durationInMinutes" value={formData.durationInMinutes} onChange={handleInputChange} required />
                                </div>
                                <div className="form__group">
                                    <label className="form__label">Limit miejsc</label>
                                    <input className="form__input" type="number" min="1" name="maxParticipants" value={formData.maxParticipants} onChange={handleInputChange} required />
                                </div>
                                <div className="form__group">
                                    <label className="form__label">Data i godzina</label>
                                    <input className="form__input" type="datetime-local" name="startTime" value={formData.startTime} onChange={handleInputChange} required />
                                </div>
                                <div className="form__group">
                                    <label className="form__label">Trener</label>
                                    <select className="form__select" name="trainerId" value={formData.trainerId} onChange={handleInputChange} required>
                                        <option value="" disabled>Wybierz trenera...</option>
                                        {trainers.map(t => (
                                            <option key={t.id} value={t.id}>{t.name} {t.lastName}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form__group">
                                    <label className="form__label">Sala fitness</label>
                                    <select className="form__select" name="roomId" value={formData.roomId} onChange={handleInputChange} required>
                                        <option value="" disabled>Wybierz salę...</option>
                                        {rooms.map(r => (
                                            <option key={r.id} value={r.id}>{r.name} ({r.roomName} - Max: {r.capacity} osób)</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <button type="submit" className="btn btn--submit">
                                {editingClassId ? "Zapisz zmiany" : "Zaplanuj zajęcia"}
                            </button>
                        </form>
                    </section>
                )}

                <section className="classes-page__list-section">
                    <h2 className="classes-page__subtitle">Grafik Zajęć ({classes.length})</h2>
                    
                    {classes.length === 0 ? (
                        <p className="classes-page__empty-state">Brak zaplanowanych zajęć.</p>
                    ) : (
                        <div className="table-container">
                            <table className="table">
                                <thead className="table__head">
                                    <tr className="table__row">
                                        <th className="table__header">ID</th>
                                        <th className="table__header">Nazwa</th>
                                        <th className="table__header">Trener</th>
                                        <th className="table__header">Sala</th>
                                        <th className="table__header">Data</th>
                                        <th className="table__header">Czas trwania</th>
                                        <th className="table__header">Status</th>
                                        <th className="table__header">Akcje</th>
                                    </tr>
                                </thead>
                                <tbody className="table__body">
                                    {classes.map(c => (
                                        <tr key={c.id} className="table__row">
                                            <td className="table__cell">{c.id}</td>
                                            <td className="table__cell">{c.nameClass}</td>
                                            <td className="table__cell">{c.trainer ? `${c.trainer.name} ${c.trainer.lastName}` : "Brak"}</td>
                                            <td className="table__cell">{c.fitnessRoom ? c.fitnessRoom.roomName : "Brak"}</td>
                                            <td className="table__cell">{new Date(c.startTime).toLocaleString('pl-PL')}</td>
                                            <td className="table__cell">{c.durationInMinutes} min</td>
                                            <td className="table__cell">
                                                <span className={`badge ${c.activeClass ? 'badge--active' : 'badge--inactive'}`}>
                                                    {c.activeClass ? "Aktywne" : "Odwołane"}
                                                </span>
                                            </td>
                                            <td className="table__cell">
                                                {/* Warunkowe renderowanie przycisków tylko dla aktywnych zajęć */}
                                                {c.activeClass && (
                                                    <div style={{ display: 'flex', gap: '10px' }}>
                                                        <button 
                                                            className="btn btn--secondary"
                                                            onClick={() => handleEditClick(c)}
                                                        >
                                                            Edytuj
                                                        </button>
                                                        <button 
                                                            className="btn btn--danger"
                                                            onClick={() => handleDeactivateClass(c.id)}
                                                        >
                                                            Odwołaj
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};

export default AdminClassesPage;