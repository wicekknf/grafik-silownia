import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RegisterPage.css";
import axios from "axios";

const RegisterPage = () => {
	const [name, setName] = useState("");
	const [nameAlarm, setNameAlarm] = useState("");
	const [lastName, setLastName] = useState("");
	const [lastNameAlarm, setLastNameAlarm] = useState("");
	const [email, setEmail] = useState("");
	const [emailAlarm, setEmailAlarm] = useState("");
	const [phone, setPhone] = useState("");
	const [phoneAlarm, setPhoneAlarm] = useState("");
	const [password, setPassword] = useState("");
	const [passwordAlarm, setPasswordAlarm] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [confirmPasswordAlarm, setConfirmPasswordAlarm] = useState("");

	const navigate = useNavigate();

	const navigateToLoginPage = () => {
		navigate("/login");
	};

	const handleRegister = async (event) => {
		event.preventDefault();
		let isValid = true;
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (name.length === 0) {
			setNameAlarm("Imię nie może być puste");
			isValid = false;
		}
		if (lastName.length === 0) {
			setLastNameAlarm("Nazwisko nie może być puste");
			isValid = false;
		}
		if (email.length === 0) {
			setEmailAlarm("Adres e-mail nie może być pusty");
			isValid = false;	
		} else if (!emailRegex.test(email)) {
			setEmailAlarm("Nieprawidłowy format adresu e-mail");
			isValid = false;
		}
		if (phone.length === 0) {
			setPhoneAlarm("Numer telefonu nie może być pusty");
			isValid = false;
		}
		if (password.length < 6) {
			setPasswordAlarm("Hasło musi mieć co najmniej 6 znaków");
			isValid = false;
		}
		if (password !== confirmPassword) {
			setConfirmPasswordAlarm("Hasła nie są zgodne");
			isValid = false;
		}
		if (!isValid) {
			return;
		}

		try {
			const payload = {
				name: name,
				lastName: lastName,
				email: email,
				password: password,
				phone: phone,
				accountActive: true
			};
			const response = await axios.post("http://localhost:8081/api/members", payload);
			console.log("User registered successfully:", response.data);
			alert("Rejestracja przebiegła pomyślnie.");
			navigateToLoginPage();
		}
		catch (error) {
			// Sprawdzamy, czy błąd pochodzi z serwera i jest to odrzucenie danych (400 Bad Request)
            if (error.response && error.response.status === 400) {
                const errorData = error.response.data;

                // Logika wyłuskiwania komunikatu ze Spring Boota:
                
                // Scenariusz 1: Spring zwraca standardowy obiekt z polem "message"
                if (errorData && errorData.message) {
                    setEmailAlarm(errorData.message);
                } 
                // Scenariusz 2: Spring zwraca czysty tekst
                else if (typeof errorData === 'string') {
                    setEmailAlarm(errorData);
                } 
                // Scenariusz 3: Spring zwraca mapę błędów (np. {"email": "Użytkownik już istnieje"})
                else if (typeof errorData === 'object') {
                    // Szukamy klucza 'email' lub bierzemy pierwszy lepszy komunikat z obiektu
                    const errorMessage = errorData.email || Object.values(errorData)[0];
                    setEmailAlarm(errorMessage);
                } else {
                    setEmailAlarm("Odrzucono dane. Sprawdź poprawność.");
                }
            } else {
                // Fallback dla błędów sieciowych lub statusów 500 (Internal Server Error)
                console.error("Błąd podczas rejestracji:", error);
                alert("Wystąpił nieoczekiwany błąd serwera. Spróbuj ponownie.");
            }
		}
		
	};

	return (
		<div className='register-container'>
			<form
				className='register-form'
				onSubmit={handleRegister}
			>
				<h2>Zarejestruj się</h2>
				<input
					className='register-input'
					type='text'
					placeholder='Imię'
					value={name}
					onChange={(event) => {
						setName(event.target.value);
						setNameAlarm("");
					}}
				/>
				{nameAlarm && <span className='alarm'>{nameAlarm}</span>}
				<input
					className='register-input'
					type='text'
					placeholder='Nazwisko'
					value={lastName}
					onChange={(event) => {
						setLastName(event.target.value);
						setLastNameAlarm("");
					}}
				/>
				{lastNameAlarm && <span className='alarm'>{lastNameAlarm}</span>}
				<input
					className='register-input'
					type='text'
					placeholder='Adres e-mail'
					value={email}
					onChange={(event) => {
						setEmail(event.target.value);
						setEmailAlarm("");
					}}
				/>
				{emailAlarm && <span className='alarm'>{emailAlarm}</span>}
				<input
					className='register-input'
					type='text'
					placeholder='Numer telefonu'
					value={phone}
					onChange={(event) => {
						setPhone(event.target.value);
						setPhoneAlarm("");
					}}
				/>
				{phoneAlarm && <span className='alarm'>{phoneAlarm}</span>}
				<input
					className='register-input'
					type='password'
					placeholder='Hasło'
					value={password}
					onChange={(event) => {
						setPassword(event.target.value);
						setPasswordAlarm("");
					}}
				/>
				{passwordAlarm && <span className='alarm'>{passwordAlarm}</span>}
				<input
					className='register-input'
					type='password'
					placeholder='Potwierdź hasło'
					value={confirmPassword}
					onChange={(event) => {
						setConfirmPassword(event.target.value);
						setConfirmPasswordAlarm("");
					}}
				/>
				{confirmPasswordAlarm && <span className='alarm'>{confirmPasswordAlarm}</span>}
				<button
					type='submit'
					className='createMember-button'
				>
					Utwórz konto
				</button>
				<button
					type='button'
					onClick={navigateToLoginPage}
					className='createMemberReturn-button'
				>
					Wróć do logowania
				</button>
			</form>
		</div>
	);
};

export default RegisterPage;
