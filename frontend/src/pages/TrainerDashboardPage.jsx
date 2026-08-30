import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import "./TrainerDashboardPage.css"


const TrainerDashboardPage = () => {
    const { credentials, userProfile } = useContext(AuthContext);
    const [myClasses, setMyClasses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const [expandedClassId, setExpandedClassId] = useState(null);
    const [participants, setParticipants] = useState([]);
    const [isLoadingParticipants, setIsLoadingParticipants] = useState(false);

    useEffect(() => {
        const fetchTrainerClasses = async () => {
            try {
                const config = {
                    auth: { username: credentials.email, password: credentials.password }
                };

                const response = await axios.get("http://localhost:8081/api/classes", config);

                const trainerClasses = response.data.filter(
                    c => c.trainer && c.trainer.id === userProfile.id && c.activeClass
                );

                const sortedClasses = trainerClasses.sort((a, b) => {
                    return new Date(a.startTime) - new Date(b.startTime);
                });

                setMyClasses(sortedClasses);
            } catch (error) {
                console.error("Błąd pobierania zajęć trenera:", error);
            } finally {
                setIsLoading(false);
            }
        };

        if (credentials && userProfile) fetchTrainerClasses();
    }, [credentials, userProfile]);

    const handleToggleParticipants = async (classId) => {
        if (expandedClassId === classId) {
            setExpandedClassId(null);
            setParticipants([]);
            return;
        }

        setExpandedClassId(classId);
        setIsLoadingParticipants(true);

        try {
            const config = {
                auth: { username: credentials.email, password: credentials.password }
            };
            
            const response = await axios.get(`http://localhost:8081/api/reservations/class/${classId}`, config);
            const activeReservations = response.data.filter(r => r.reservationStatus === 'ACTIVE');
            
            setParticipants(activeReservations);
        } catch (error) {
            console.error("Błąd pobierania uczestników:", error);
            alert("Nie udało się pobrać listy uczestników.");
            setExpandedClassId(null); 
        } finally {
            setIsLoadingParticipants(false);
        }
    };

    if (isLoading) return <div className="loading-spinner">Ładowanie panelu trenera...</div>;

    return (
        <div className="schedule-page">
            <div className="back-link-wrapper">
                <Link to="/" className="btn-back-link">
                    ⬅ Wróć do Strony Głównej
                </Link>
            </div>
            
            <header className="schedule-header">
                <h1>Panel Trenera</h1>
                <p>Witaj {userProfile.name}! Oto zajęcia, które prowadzisz.</p>
            </header>

            {myClasses.length === 0 ? (
                <div className="empty-state">
                    Nie masz obecnie przypisanych żadnych zajęć w grafiku.
                </div>
            ) : (
                <div className="classes-grid">
                    {myClasses.map(c => {
                        const dateObj = new Date(c.startTime);
                        const formattedDate = dateObj.toLocaleDateString('pl-PL', {
                            weekday: 'long', day: 'numeric', month: 'long'
                        });
                        const formattedTime = dateObj.toLocaleTimeString('pl-PL', {
                            hour: '2-digit', minute: '2-digit'
                        });

                        const isExpanded = expandedClassId === c.id;

                        return (
                            <div key={c.id} className="class-card">
                                <div className="class-card__header">
                                    <h3 className="class-card__title">{c.nameClass}</h3>
                                    <span className="class-card__time">{formattedTime}</span>
                                </div>
                                
                                <div className="class-card__body">
                                    <p className="class-card__date">{formattedDate}</p>
                                    <p className="class-card__detail">
                                        <strong>Sala:</strong> {c.fitnessRoom ? c.fitnessRoom.roomName : "Brak informacji"}
                                    </p>
                                    <p className="class-card__detail">
                                        <strong>Czas trwania:</strong> {c.durationInMinutes} min
                                    </p>
                                    <p className="class-card__detail">
                                        <strong>Limit miejsc:</strong> {c.maxParticipants}
                                    </p>

                                    {/* ROZWIJANA SEKCJA UCZESTNIKÓW */}
                                    {isExpanded && (
                                        <div className="participants-container">
                                            <h4 className="participants-title">
                                                Lista obecności
                                            </h4>
                                            
                                            {isLoadingParticipants ? (
                                                <p className="participants-message">Pobieranie bazy klientów...</p>
                                            ) : participants.length === 0 ? (
                                                <p className="participants-message">Nikt jeszcze nie zapisał się na ten trening.</p>
                                            ) : (
                                                <ul className="participants-list">
                                                    {participants.map((res, index) => (
                                                        <li key={res.id} className="participants-list-item">
                                                            <strong className="participants-list-number">{index + 1}.</strong> 
                                                            {res.member?.name} {res.member?.lastName}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div className="class-card__footer">
                                    {/* Dodana klasa 'btn-expanded' jeśli lista jest rozwinięta, by móc nadpisać kolory w CSS */}
                                    <button 
                                        className={`btn full-width ${isExpanded ? 'btn-secondary btn-expanded' : 'btn-primary'}`}
                                        onClick={() => handleToggleParticipants(c.id)}
                                    >
                                        {isExpanded ? "Ukryj uczestników" : "Zobacz uczestników"}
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

export default TrainerDashboardPage;