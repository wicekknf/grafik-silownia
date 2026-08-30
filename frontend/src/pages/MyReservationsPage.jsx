import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import "./MyReservationsPage.css";
const MyReservationsPage = () => {
    const { credentials, userProfile } = useContext(AuthContext);
    const [reservations, setReservations] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchMyReservations = async () => {
            try {
                const config = {
                    auth: { username: credentials.email, password: credentials.password }
                };

                const response = await axios.get(
                    `http://localhost:8081/api/reservations/member/${userProfile.id}`, 
                    config
                );

                // 1. KULOODPORNY FILTR: Odrzucamy stare rezerwacje (tzw. sieroty bazy danych), 
                // które nie mają powiązanego obiektu zajęć lub daty rozpoczęcia.
                const validReservations = response.data.filter(
                    r => r.fitnessClass && r.fitnessClass.startTime && r.reservationStatus==='ACTIVE'
                );

                // 2. Bezpieczne sortowanie chronologiczne
                const sortedReservations = validReservations.sort((a, b) => {
                    return new Date(a.fitnessClass.startTime) - new Date(b.fitnessClass.startTime);
                });

                setReservations(sortedReservations);
            } catch (error) {
                console.error("Błąd pobierania rezerwacji:", error);
            } finally {
                setIsLoading(false);
            }
        };

        if (credentials && userProfile) fetchMyReservations();
    }, [credentials, userProfile]);

    const handleCancelReservation = async (reservationId) => {
        if (!window.confirm("Czy na pewno chcesz odwołać swoją rezerwację na ten trening?")) {
            return;
        }

        try {
            const config = {
                auth: { username: credentials.email, password: credentials.password }
            };

            await axios.delete(`http://localhost:8081/api/reservations/${reservationId}`, config);
            
            // Reaktywna aktualizacja widoku - usuwamy anulowaną rezerwację ze stanu
            setReservations(reservations.filter(r => r.id !== reservationId));
            alert("Rezerwacja została odwołana.");
        } catch (error) {
            console.error("Błąd podczas anulowania rezerwacji:", error);
            alert("Nie udało się odwołać rezerwacji.");
        }
    };

    if (isLoading) return <div className="loading-spinner">Ładowanie Twojego grafiku...</div>;

    return (
        <div className="schedule-page">
            <header className="schedule-header">
                <Link to="/" className="btn-back-link" style={{ width: 'auto', marginBottom: '20px' }}>
                    ⬅ Wróć do Panelu
                </Link>
                <h1>Moje Rezerwacje</h1>
                <p>Lista Twoich nadchodzących treningów.</p>
            </header>

            {reservations.length === 0 ? (
                <div className="empty-state">
                    Nie jesteś zapisany na żadne zajęcia. <Link to="/schedule">Przejdź do grafiku</Link>, aby coś wybrać!
                </div>
            ) : (
                <div className="classes-grid">
                    {reservations.map(reservation => {
                        const c = reservation.fitnessClass;
                        // Zabezpieczenie na wypadek, gdyby zajęcia zostały usunięte z bazy
                        if (!c) return null; 

                        const dateObj = new Date(c.startTime);
                        const formattedDate = dateObj.toLocaleDateString('pl-PL', {
                            weekday: 'long', day: 'numeric', month: 'long'
                        });
                        const formattedTime = dateObj.toLocaleTimeString('pl-PL', {
                            hour: '2-digit', minute: '2-digit'
                        });

                        return (
                            <div key={reservation.id} className="class-card">
                                <div className="class-card__header">
                                    <h3 className="class-card__title">{c.nameClass}</h3>
                                    <span className="class-card__time">{formattedTime}</span>
                                </div>
                                
                                <div className="class-card__body">
                                    <p className="class-card__date">{formattedDate}</p>
                                    <p className="class-card__detail">
                                        <strong>Trener:</strong> {c.trainer ? `${c.trainer.name} ${c.trainer.lastName}` : "Brak informacji"}
                                    </p>
                                    <p className="class-card__detail">
                                        <strong>Sala:</strong> {c.fitnessRoom ? c.fitnessRoom.roomName : "Brak informacji"}
                                    </p>
                                    <p className="class-card__detail">
                                        <strong>Czas trwania:</strong> {c.durationInMinutes} min
                                    </p>
                                </div>

                                <div className="class-card__footer">
                                    <button 
                                        className="btn btn-secondary full-width"
                                        onClick={() => handleCancelReservation(reservation.id)}
                                        style={{ borderColor: '#ff416c', color: '#ff416c' }}
                                    >
                                        Odwołaj rezerwację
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

export default MyReservationsPage;