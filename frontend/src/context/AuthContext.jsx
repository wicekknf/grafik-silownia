import { createContext, useState } from "react";
import { useEffect } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
	const [credentials, setCredentials] = useState(null);

	const [userProfile, setUserProfile] = useState(null);

	useEffect(() => {
		const fetchMembers = async () => {
			try {
				// Wywołanie HTTP GET z dołączeniem nagłówków Basic Auth
				const response = await axios.get(
					"http://localhost:8081/api/members/user",
					{
						auth: {
							username: credentials.email,
							password: credentials.password,
						},
					},
				);

				console.log("Dane pobrane z serwera:", response.data);

				setUserProfile(response.data);
			} catch (error) {
				console.error("Błąd podczas pobierania danych:", error);
			}
		};

		if (credentials) {
			fetchMembers();
		}
	}, [credentials]);

	const login = (userEmail, userPassword) => {
		setCredentials({ email: userEmail, password: userPassword });
	};

	const logout = () => {
		setCredentials(null);
		setUserProfile(null);
	};

	return (
		<AuthContext.Provider value={{ credentials, login, logout, userProfile }}>
			{children}
		</AuthContext.Provider>
	);
};
