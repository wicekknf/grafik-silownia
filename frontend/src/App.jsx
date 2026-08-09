import "./App.css";
import axios from "axios";
import { useEffect } from "react";

function App() {
	useEffect(() => {
		axios
			.get("http://localhost:8081/api/members", {
				auth: {
					username: "lazinski.w@wp.pl",
					password: "admin123",
				},
			})
			.then((response) => {
				console.log(response.data);
			})
			.catch((error) => {
				console.error("Błąd podczas pobierania danych:", error);
			});
	}, []);

	return (
		<>
			<h1>Panel aplikacji</h1>
		</>
	);
}

export default App;


// {
//   "name": "Wiktor",
//   "lastName": "Lazinski",
//   "email": "lazinski.w@wp.pl",
//   "password": "admin123",
//   "phone": "000 000 000",
//   "accountActive": true,
//   "role": "ADMIN"
// }