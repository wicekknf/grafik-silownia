import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import "./AdminRoomsPage.css"; // Importujemy style specyficzne dla tej strony

const AdminRoomsPage = () => {
    const [rooms, setRooms] = useState([]);
    const [roomName, setRoomName] = useState("");
    const [capacity, setCapacity] = useState("");
    const { credentials } = useContext(AuthContext);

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
            alert("Nie udało się dodać sali. Sprawdź konsolę.");
        }
    };

    // NOWA FUNKCJA: Usuwanie sali (zintegrowana z Twoim endpointem DELETE)
    const handleDeleteRoom = async (roomId) => {
        // Blokada UX zapobiegająca przypadkowemu kliknięciu
        if (!window.confirm("Czy na pewno chcesz usunąć tę salę?")) return;

        try {
            await axios.delete(`http://localhost:8081/api/rooms/${roomId}`, {
                auth: { username: credentials.email, password: credentials.password }
            });

            // Reaktywna aktualizacja widoku: filtrujemy tablicę, odrzucając usunięty element
            setRooms(rooms.filter((room) => room.id !== roomId));
        } catch (error) {
            console.error("Błąd podczas usuwania sali:", error);
            alert("Nie udało się usunąć sali. Może być przypisana do istniejących zajęć.");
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
                    {/* LEWY PANEL - FORMULARZ */}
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

                    {/* PRAWY PANEL - LISTA */}
                    <div className="admin-list-card">
                        <h2>Lista Sal ({rooms.length})</h2>
                        {rooms.length === 0 ? (
                            <p className="empty-state">Brak dodanych sal w systemie.</p>
                        ) : (
                            <ul className="admin-list">
                                {rooms.map((room) => (
                                    <li key={room.id} className="admin-list-item">
                                        <div className="room-info">
                                            <span className="room-name">{room.roomName}</span>
                                            <span className="room-capacity">Miejsc: {room.capacity}</span>
                                        </div>
                                        
                                        {/* NOWY PRZYCISK: Usuwanie */}
                                        <button 
                                            onClick={() => handleDeleteRoom(room.id)} 
                                            className="admin-delete-btn"
                                            title="Usuń salę"
                                        >
                                            Usuń
                                        </button>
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