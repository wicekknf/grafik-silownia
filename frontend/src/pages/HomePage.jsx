import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import {Link} from "react-router-dom";

const HomePage = () => {

	const { credentials, userProfile } = useContext(AuthContext);

	if (!userProfile) {
		return (
			<div>
				<h1>Ładowanie profilu...</h1>

				{/* Prosty test renderowania, aby sprawdzić czy stan się zaktualizował */}
			</div>
		);
	}

	return (
		<div>
			<h1>Witaj, {userProfile.name}</h1>
			{userProfile.role === "ADMIN" && <Link to="/admin/rooms"><button>Panel Administratora</button></Link>} 
		</div>
	);
};

export default HomePage;
