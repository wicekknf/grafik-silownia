// 1. IMPORTY HOOKÓW (Narzędzi Reacta)
// useState - pozwala na stworzenie lokalnej pamięci (zmiennych) w komponencie.
// useContext - pozwala "podłączyć się" do globalnej pamięci (naszego AuthContext).
import { useState, useContext } from "react";
import axios from "axios";
// useNavigate - hak z biblioteki rutera pozwalający na programową zmianę strony (bez przeładowania przeglądarki).
import { Link, useNavigate } from "react-router-dom";
import "./LoginPage.css";

// Importujemy nasz "interfejs" globalnego stanu, aby useContext wiedział, do czego się podpiąć.
import { AuthContext } from "../context/AuthContext.jsx";

const LoginPage = () => {
	// 2. LOKALNY STAN KOMPONENTU
	// Destrukturyzacja tablicy: pierwsza wartość to zmienna czytająca, druga to funkcja (setter) do jej modyfikacji.
	// Kiedy wywołasz setter (np. setEmail), React automatycznie odświeży (przerenderuje) ten komponent.
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const [emailError, setEmailError] = useState("");
	const [passwordError, setPasswordError] = useState("");

	// Inicjalizacja narzędzia do nawigacji.
	const navigate = useNavigate();

	// 3. KONSUMPCJA GLOBALNEGO STANU
	// Wyciągamy z naszego globalnego sejfu (AuthContext) wyłącznie funkcję 'login'.
	const { login } = useContext(AuthContext);

	// 4. LOGIKA BIZNESOWA FORMULARZA (Event Handler)
	// Zdarzenie 'e' (event) jest automatycznie przekazywane przez przeglądarkę przy wysłaniu formularza.
	const handleLogin = (e) => {
		// Zatrzymujemy domyślne zachowanie HTML, czyli przeładowanie całej strony po kliknięciu "Submit".
		// Dzięki temu nie tracimy naszego stanu w React (Single Page Application).
		e.preventDefault();

		let isValid = true;
		if (email.length === 0) {
			setEmailError("Podaj adres e-mail");
			isValid = false;
		}
		if (password.length === 0) {
			setPasswordError("Podaj hasło");	
			isValid = false;
		}
		 if (!isValid) {
			return;
		}

		axios
			.get("http://localhost:8081/api/members/user", {
				// Axios automatycznie przekształca to na nagłówek 'Authorization: Basic [Base64]'
				auth: {
					username: email,
					password: password,
				},
			})
			.then((response) => {
				console.log(response.data);

				// Zapisujemy poświadczenia do globalnego stanu aplikacji.
				// Od tego momentu zmienna 'credentials' w AuthProvider przestaje być nullem.
				login(email, password);

				// Przekierowujemy użytkownika na ścieżkę główną.
				navigate("/");
			})
			.catch((error) => {
				// Sprawdzamy, czy Spring Security odrzuciło nasze poświadczenia (Status 401)
                if (error.response && error.response.status === 401) {
                    // Wykorzystujemy istniejący stan błędu hasła, aby wyświetlić komunikat pod inputem
                    setPasswordError("Niepoprawny adres e-mail lub hasło.");
                } 
                // Zabezpieczenie na wypadek innych błędów (np. serwer wyłączony - status 0 lub 500)
                else {
                    console.error("Błąd sieciowy podczas logowania:", error);
                    setPasswordError("Wystąpił problem z połączeniem z serwerem.");
                }
			});
	};

	// 5. WARSTWA WIDOKU (JSX)
	return (
		<div className='login-container'>
			{/* Przypinamy naszą funkcję handleLogin do zdarzenia onSubmit całego formularza */}
			<form
				className='login-form'
				onSubmit={handleLogin}
			>
				<h2>Zaloguj się</h2>
				{/* WZORZEC CONTROLLED COMPONENT (Komponent Kontrolowany) */}
				{/* 1. value={email} -> Input wyświetla ZAWSZE tylko to, co jest w stanie Reacta (Single Source of Truth). */}
				{/* 2. onChange -> Kiedy użytkownik wciska klawisz, przechwytujemy nową wartość (event.target.value) 
                                   i wrzucamy ją do stanu przez setEmail(). Stan się zmienia, React odświeża input. */}
				<input
					className='login-input'
					type='text'
					placeholder='Adres e-mail'
					value={email}
					onChange={(event) => {setEmail(event.target.value); setEmailError("");}}
				/>
				{emailError && <span className="alarm">{emailError}</span>}
				<input
					className='login-input'
					type='password'
					placeholder='Hasło'
					value={password}
					onChange={(event) => {setPassword(event.target.value); setPasswordError("");}}
				/>
				{passwordError && <span className="alarm">{passwordError}</span>}
				{/* Przycisk typu 'submit' automatycznie wyzwala zdarzenie onSubmit na tagu <form> */}
				<button
					className='login-button'
					type='submit'
				>
					Zaloguj
				</button>
				{/* Typ 'button' zapobiega domyślnemu wysłaniu formularza (submit) */}
				<button
					type='button'
					onClick={() => navigate("/register")}
					className='btn-secondary'
				>
					Zarejestruj się
				</button>
			</form>
		</div>
	);
};

export default LoginPage;
