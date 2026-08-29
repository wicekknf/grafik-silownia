import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import "./AdminRoomsPage.css";

const AdminRoomsPage = () => {
    // STANY FORMULARZA DODAWANIA
    const [rooms, setRooms] = useState([]);
    const [roomName, setRoomName] = useState("");
    const [capacity, setCapacity] = useState("");
    const { credentials } = useContext(AuthContext);

    // NOWE STANY: Obsługa edycji w linii
    const [editingRoomId, setEditingRoomId] = useState(null);
    const [editRoomName, setEditRoomName] = useState("");
    const [editCapacity, setEditCapacity] = useState("");

    // POBIERANIE SAL (GET)
    useEffect(() => {
        const fetchRooms = async () => {
            try {
                const response = await axios.get("http://localhost:8081/api/rooms", {
                    auth: { username: credentials.email, password: credentials.password },
                });
                setRooms(response.data);
            } catch (error) {
                console.error("Błąd podczas pobierania sal:", error);
            }
        };
        if (credentials) fetchRooms();
    }, [credentials]);

    // DODAWANIE SALI (POST)
    const handleAddRoom = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                "http://localhost:8081/api/rooms",
                { roomName: roomName, capacity: parseInt(capacity, 10) },
                { auth: { username: credentials.email, password: credentials.password } }
            );
            setRooms([...rooms, response.data]);
            setRoomName("");
            setCapacity("");
        } catch (error) {
            console.error("Błąd podczas dodawania sali:", error);
            alert("Nie udało się dodać sali.");
        }
    };

    // USUWANIE SALI (DELETE)
    const handleDeleteRoom = async (roomId) => {
        if (!window.confirm("Czy na pewno chcesz usunąć tę salę?")) return;
        try {
            await axios.delete(`http://localhost:8081/api/rooms/${roomId}`, {
                auth: { username: credentials.email, password: credentials.password }
            });
            setRooms(rooms.filter((room) => room.id !== roomId));
        } catch (error) {
            console.error("Błąd podczas usuwania sali:", error);
            alert("Nie udało się usunąć sali.");
        }
    };

    // NOWE FUNKCJE: Cykl życia edycji (PATCH)
    const handleEditClick = (room) => {
        setEditingRoomId(room.id);
        setEditRoomName(room.roomName);
        setEditCapacity(room.capacity);
    };

    const handleCancelEdit = () => {
        setEditingRoomId(null);
    };

    const handleSaveEdit = async (roomId) => {
        try {
            const response = await axios.patch(
                `http://localhost:8081/api/rooms/${roomId}`,
                { 
                    roomName: editRoomName, 
                    capacity: parseInt(editCapacity, 10) 
                },
                { auth: { username: credentials.email, password: credentials.password } }
            );

            setRooms(rooms.map((room) => (room.id === roomId ? response.data : room)));
            setEditingRoomId(null);
        } catch (error) {
            console.error("Błąd podczas aktualizacji sali:", error);
            alert("Nie udało się zaktualizować sali.");
        }
    };

    return (
        <div className="admin-container align-top">
            <div className="admin-content">
                <Link to="/admin" className="admin-back-link">
                    ⬅ Wróć do Panelu
                </Link>

                <h1 className="admin-page-title">Zarządzanie salami</h1>

                <div className="admin-panels">
                    {/* LEWY PANEL - FORMULARZ DODAWANIA */}
                    <form onSubmit={handleAddRoom} className="admin-form-card">
                        <h2>Dodaj nową salę</h2>
                        <div className="input-group">
                            <label>Nazwa sali</label>
                            <input
                                className="admin-input"
                                type="text"
                                placeholder="np. Sala Fitness A"
                                value={roomName}
                                onChange={(e) => setRoomName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label>Pojemność (osoby)</label>
                            <input
                                className="admin-input"
                                type="number"
                                min="1"
                                placeholder="np. 20"
                                value={capacity}
                                onChange={(e) => setCapacity(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="admin-submit-btn">Dodaj Salę</button>
                    </form>

                    {/* PRAWY PANEL - LISTA Z MOŻLIWOŚCIĄ EDYCJI */}
                    <div className="admin-list-card">
                        <h2>Lista Sal ({rooms.length})</h2>
                        {rooms.length === 0 ? (
                            <p className="empty-state">Brak dodanych sal w systemie.</p>
                        ) : (
                            <ul className="admin-list">
                                {rooms.map((room) => (
                                    <li key={room.id} className="admin-list-item">
                                        
                                        {editingRoomId === room.id ? (
                                            // --- WIDOK EDYCJI ---
                                            <div className="room-edit-mode">
                                                <input
                                                    className="admin-input edit-input-name"
                                                    type="text"
                                                    value={editRoomName}
                                                    onChange={(e) => setEditRoomName(e.target.value)}
                                                />
                                                <input
                                                    className="admin-input edit-input-capacity"
                                                    type="number"
                                                    min="1"
                                                    value={editCapacity}
                                                    onChange={(e) => setEditCapacity(e.target.value)}
                                                />
                                                <div className="admin-actions">
                                                    <button onClick={() => handleSaveEdit(room.id)} className="admin-save-btn">
                                                        Zapisz
                                                    </button>
                                                    <button onClick={handleCancelEdit} className="admin-cancel-btn">
                                                        Anuluj
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            // --- WIDOK PODGLĄDU ---
                                            <>
                                                <div className="room-info">
                                                    <span className="room-name">{room.roomName}</span>
                                                    <span className="room-capacity">Miejsc: {room.capacity}</span>
                                                </div>
                                                
                                                <div className="admin-actions">
                                                    <button 
                                                        onClick={() => handleEditClick(room)} 
                                                        className="admin-edit-btn"
                                                    >
                                                        Edytuj
                                                    </button>
                                                    <button 
                                                        onClick={() => handleDeleteRoom(room.id)} 
                                                        className="admin-delete-btn"
                                                        title="Usuń salę"
                                                    >
                                                        Usuń
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminRoomsPage;