import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import "./SchedulePage.css";

const SchedulePage = () => {
    const { credentials } = useContext(AuthContext);
    const [classes, setClasses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchClasses = async () => {
            try {
                const config = {
                    auth: { username: credentials.email, password: credentials.password },
                };

                const response = await axios.get(
                    "http://localhost:8081/api/classes",
                    config
                );

                const now = new Date();

                // 1. Filtrowanie: tylko zajęcia w przyszłości
                const futureClasses = response.data.filter((c) => {
                    const classDate = new Date(c.startTime);
                    return classDate > now;
                });

                // 2. Sortowanie chronologiczne
                const sortedClasses = futureClasses.sort((a, b) => {
                    return new Date(a.startTime) - new Date(b.startTime);
                });

                setClasses(sortedClasses);
            } catch (error) {
                console.error("Błąd pobierania grafiku:", error);
            } finally {
                setIsLoading(false);
            }
        };

        if (credentials) fetchClasses();
    }, [credentials]);

    // DODANA FUNKCJA REZERWACJI
    const handleReserveClass = async (classObj) => {
        if (!window.confirm(`Czy na pewno chcesz zapisać się na trening: ${classObj.nameClass}?`)) {
            return;
        }

        try {
            const payload = {
                fitnessClass: { id: classObj.id }
            };

            const config = {
                auth: { username: credentials.email, password: credentials.password }
            };

            await axios.post("http://localhost:8081/api/reservations", payload, config);
            alert("Gotowe! Zostałeś pomyślnie zapisany na zajęcia.");
            
        } catch (error) {
            console.error("Krytyczny błąd podczas rezerwacji:", error);
            alert(error.response?.data?.message || "Nie udało się zapisać na zajęcia.");
        }
    };

    if (isLoading)
        return <div className='loading-spinner'>Ładowanie grafiku...</div>;

    return (
        <div className='schedule-page'>
            <div style={{ marginBottom: "20px", textAlign: "left" }}>
                <Link to='/' className='btn-back-link'>
                    ⬅ Wróć do Strony Głównej
                </Link>
            </div>
            <header className='schedule-header'>
                <h1>Grafik Zajęć</h1>
                <p>Wybierz trening i zapisz się, póki są wolne miejsca!</p>
            </header>

            {classes.length === 0 ? (
                <div className='empty-state'>
                    Brak zaplanowanych zajęć w najbliższym czasie.
                </div>
            ) : (
                <div className='classes-grid'>
                    {classes.map((c) => {
                        const dateObj = new Date(c.startTime);
                        const formattedDate = dateObj.toLocaleDateString("pl-PL", {
                            weekday: "long",
                            day: "numeric",
                            month: "long",
                        });
                        const formattedTime = dateObj.toLocaleTimeString("pl-PL", {
                            hour: "2-digit",
                            minute: "2-digit",
                        });

                        return (
                            <div key={c.id} className='class-card'>
                                <div className='class-card__header'>
                                    <h3 className='class-card__title'>{c.nameClass}</h3>
                                    <span className='class-card__time'>{formattedTime}</span>
                                </div>

                                <div className='class-card__body'>
                                    <p className='class-card__date'>{formattedDate}</p>
                                    <p className='class-card__detail'>
                                        <strong>Trener:</strong>{" "}
                                        {c.trainer
                                            ? `${c.trainer.name} ${c.trainer.lastName}`
                                            : "Brak informacji"}
                                    </p>
                                    <p className='class-card__detail'>
                                        <strong>Sala:</strong>{" "}
                                        {c.fitnessRoom ? c.fitnessRoom.roomName : "Brak informacji"}
                                    </p>
                                    <p className='class-card__detail'>
                                        <strong>Czas trwania:</strong> {c.durationInMinutes} min
                                    </p>
                                </div>

                                <div className='class-card__footer'>
                                    <button
                                        className='btn btn-primary full-width'
                                        onClick={() => handleReserveClass(c)}
                                    >
                                        Zapisz się
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default SchedulePage;