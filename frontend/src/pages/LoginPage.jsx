// 1. IMPORTY HOOKÓW (Narzędzi Reacta)
// useState - pozwala na stworzenie lokalnej pamięci (zmiennych) w komponencie.
// useContext - pozwala "podłączyć się" do globalnej pamięci (naszego AuthContext).
import { useState, useContext } from "react";
import axios from "axios";
// useNavigate - hak z biblioteki rutera pozwalający na programową zmianę strony (bez przeładowania przeglądarki).
import { useNavigate } from "react-router-dom";
import "./LoginPage.css"; 

// Importujemy nasz "interfejs" globalnego stanu, aby useContext wiedział, do czego się podpiąć.
import { AuthContext } from "../context/AuthContext.jsx";

const LoginPage = () => {
    // 2. LOKALNY STAN KOMPONENTU
    // Destrukturyzacja tablicy: pierwsza wartość to zmienna czytająca, druga to funkcja (setter) do jej modyfikacji.
    // Kiedy wywołasz setter (np. setEmail), React automatycznie odświeży (przerenderuje) ten komponent.
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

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
        
        axios
            .get("http://localhost:8081/api/members", {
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
                console.error("Błąd podczas pobierania danych:", error);
            });
    };

    // 5. WARSTWA WIDOKU (JSX)
    return (
        <div className='login-container'>
            {/* Przypinamy naszą funkcję handleLogin do zdarzenia onSubmit całego formularza */}
            <form className='login-form' onSubmit={handleLogin}>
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
                    onChange={(event) => setEmail(event.target.value)}
                />
                
                <input
                    className='login-input'
                    type='password'
                    placeholder='Hasło'
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />
                
                {/* Przycisk typu 'submit' automatycznie wyzwala zdarzenie onSubmit na tagu <form> */}
                <button className='login-button' type='submit'>
                    Zaloguj
                </button>
            </form>
        </div>
    );
};

export default LoginPage;