import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const AdminRoomsPage = () => {
    // 1. STAN LOKALNY: Inicjujemy pustą tablicą, ponieważ backend zwraca JSON Array (List<FitnessRoom>)
    const [rooms, setRooms] = useState([]);

    // 2. KONSUMPCJA KONTEKSTU: Pobieramy dane logowania niezbędne do Basic Auth
    const { credentials } = useContext(AuthContext);

    // 3. CYKL ŻYCIA (Side Effect): Wykonujemy zapytanie przy montowaniu komponentu
    useEffect(() => {
        const fetchRooms = async () => {
            try {
                const response = await axios.get("http://localhost:8081/api/rooms", {
                    auth: {
                        username: credentials.email,
                        password: credentials.password,
                    },
                });
                
                // Zapisujemy pobraną tablicę obiektów do stanu lokalnego
                setRooms(response.data);
            } catch (error) {
                console.error("Błąd podczas pobierania sal:", error);
            }
        };

        // Strażnik: Uruchamiamy zapytanie tylko, jeśli poświadczenia istnieją w pamięci
        if (credentials) {
            fetchRooms();
        }
    }, [credentials]);

    // 4. RENDEROWANIE (Widok)
    return (
        <div>
            <h1>Panel administratora - zarządzanie pokojami</h1>
            <ul>
                {/* Iterujemy po tablicy 'rooms' za pomocą funkcji map() */}
                {rooms.map((room) => (
                    // Atrybut 'key' jest krytyczny dla silnika Reacta (Reconciliation)
                    <li key={room.id}>
                        {/* 
                            Zwróć uwagę na zgodność z Twoim kontraktem API (Modelem Java): 
                            Używamy room.roomName (a nie room.name) oraz room.capacity.
                        */}
                        Sala: {room.roomName} (pojemność: {room.capacity} miejsc)
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AdminRoomsPage;