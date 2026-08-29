import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
    // 1. Pobieramy OBIEDWIE flagi z globalnego stanu
    const { credentials, userProfile } = useContext(AuthContext);

    // 2. KASKADA 1: Brak sesji w ogóle -> wyrzucamy na logowanie
    if (!credentials) {
        return <Navigate to="/login" />;
    }

    // 3. KASKADA 2: Sesja jest, ale profil (rola) jeszcze "leci" przez sieć
    // Zatrzymujemy renderowanie docelowej strony i wyświetlamy stan ładowania
    console.log("Rola w pamięci Reacta:", userProfile.role);
    if (!userProfile) {
        return <h2>Weryfikacja dostępu...</h2>;
    }

    // 4. KASKADA 3: Profil już jest, ale to zwykły użytkownik
    if (userProfile.role !== "ADMIN") {
        return <Navigate to="/" />;
    }

    // 5. SUKCES: Użytkownik to administrator. Zwracamy to, co jest w środku tagów.
    return children;
};

export default AdminRoute;