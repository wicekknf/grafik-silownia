// 1. IMPORTY
// createContext - funkcja budująca abstrakcyjne "gniazdo" (kontekst).
// useState - hak do zarządzania pamięcią (stanem), tak samo jak w zwykłym komponencie.
import { createContext, useState } from "react";

// 2. DEFINICJA KONTEKSTU (Interfejs)
// Tworzymy i eksportujemy sam identyfikator kontekstu.
// To jest to "gniazdo", do którego inne komponenty (jak Twój LoginPage)
// będą się podłączać za pomocą Hooka useContext(AuthContext).
export const AuthContext = createContext();

// 3. KOMPONENT DOSTAWCY (Zarządca Stanu)
// AuthProvider to pełnoprawny komponent Reacta, ale nie renderuje on żadnego własnego HTML-a.
// Jego jedynym celem jest otoczenie innych komponentów i wstrzyknięcie im danych.
// Parametr { children } to specjalna właściwość (prop) w React, która oznacza:
// "wszystko to, co programista umieści wewnątrz tagów <AuthProvider> ... </AuthProvider>".
export const AuthProvider = ({ children }) => {
	// 4. GLOBALNY STAN
	// Inicjalizujemy stan jako `null`. To kluczowa decyzja architektoniczna.
	// W JavaScript `null` jest wartością fałszywą (falsy).
	// Dzięki temu w naszych chronionych ścieżkach będziemy mogli napisać prosty warunek:
	// if (!credentials) { wyrzuć na stronę logowania }
	const [credentials, setCredentials] = useState(null);

	// 5. AKCJE (Mutatory Stanu)
	// Funkcja wywoływana z zewnątrz (np. z LoginPage).
	// Zmienia stan z `null` na obiekt z danymi.
	// Każda zmiana stanu globalnego spowoduje, że wszystkie komponenty czytające ten stan odświeżą się.
	const login = (userEmail, userPassword) => {
		setCredentials({ email: userEmail, password: userPassword });
	};

	// Funkcja czyszcząca stan (przywraca wartość fałszywą `null`).
	const logout = () => {
		setCredentials(null);
	};

	// 6. ROZGŁASZANIE DANYCH (Broadcast)
	return (
		// Używamy zdefiniowanego wyżej AuthContext i dodajemy do niego wbudowany komponent .Provider.
		// Atrybut 'value' to obiekt, który wysyłamy w świat. Każdy komponent znajdujący się wewnątrz
		// (czyli w {children}) będzie miał fizyczny dostęp do zmiennej credentials oraz funkcji login i logout.
		<AuthContext.Provider value={{ credentials, login, logout }}>
			{/* Tutaj ostatecznie wyląduje Twoje <App /> z pliku main.jsx */}
			{children}
		</AuthContext.Provider>
	);
};
