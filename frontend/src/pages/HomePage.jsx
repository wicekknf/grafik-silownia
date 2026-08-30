import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
	// Wyciągamy dane użytkownika oraz funkcję wylogowania
	const { userProfile, logout } = useContext(AuthContext);

	// Wyświetlanie ekranu ładowania (z animacją zdefiniowaną w CSS)
	if (!userProfile) {
		return (
			<div className='home-container'>
				<h1 className='loading-text'>Ładowanie profilu...</h1>
			</div>
		);
	}

	return (
		<div className='home-container'>
			<div className='home-card'>
				<h1>
					Witaj, <span>{userProfile.name}</span>
				</h1>
				<p>Gotowy na dzisiejszy trening?</p>

				<div className='home-actions'>
					{/* GŁÓWNA AKCJA DLA WSZYSTKICH ZALOGOWANYCH */}
					<Link
						to='/schedule'
						className='btn btn-primary'
					>
						📅 Przeglądaj Grafik
					</Link>

					{/* STREFA KLIENTA (MEMBER) */}
					{(userProfile.role === "MEMBER" || userProfile.role === "ADMIN") && (
						<Link
							to='/my-reservations'
							className='btn btn-secondary'
						>
							💪 Moje Rezerwacje
						</Link>
					)}

					{/* STREFA TRENERA (TRAINER) */}
					{userProfile.role === "TRAINER" && (
						<Link
							to='/trainer'
							className='btn btn-secondary'
						>
							🏋️‍♂️ Panel Trenera
						</Link>
					)}

					{/* STREFA ADMINISTRATORA (ADMIN) */}
					{userProfile.role === "ADMIN" && (
						<Link
							to='/admin'
							className='btn btn-secondary'
						>
							⚙️ Panel Administratora
						</Link>
					)}

					{/* PRZYCISK WYLOGOWANIA */}
					<button
						onClick={logout}
						className='btn btn-secondary'
						style={{ marginTop: "10px" }}
					>
						Wyloguj się
					</button>
				</div>
			</div>
		</div>
	);
};

export default HomePage;
