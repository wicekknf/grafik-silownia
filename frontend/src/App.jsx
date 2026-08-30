// 1. IMPORTY
// Importujemy globalne style dla całej aplikacji.
import "./App.css";

// Importujemy z biblioteki react-router-dom dwa kluczowe komponenty służące do nawigacji.
import { Routes, Route } from "react-router-dom";

// Importujemy nasze własne widoki (strony), które stworzyliśmy w folderze 'pages'.
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";

// Importujemy nasz komponent chroniący ścieżki (ProtectedRoute), który sprawdza, czy użytkownik jest zalogowany.
import ProtectRoute from "./components/ProtectedRoute.jsx";

// Importujemy nasz komponent nawigacyjny (Navbar), który będzie wyświetlany na wszystkich stronach.
import Navbar from "./components/Navbar.jsx";

// Importujemy naszą stronę rejestracji, aby móc ją wykorzystać w routingu.
import RegisterPage from "./pages/RegisterPage.jsx";
import AdminRoute from "./components/AdminRoute.jsx";
import AdminRoomsPage from "./pages/AdminRoomsPage.jsx";
import AdminDashboardPage from "./pages/AdminDashboardPage.jsx";
import AdminUsersPage from "./pages/AdminUsersPage.jsx";
import AdminUserDetailsPage from "./pages/AdminUserDetailsPage.jsx";
import AdminClassesPage from "./pages/AdminClassesPage.jsx";
import SchedulePage from "./pages/SchedulePage.jsx";
import MyReservationsPage from "./pages/MyReservationsPage.jsx";
import TrainerDashboardPage from "./pages/TrainerDashboardPage.jsx";

// 2. GŁÓWNY KOMPONENT APLIKACJI
// To jest dokładnie ten komponent <App />, który w pliku głównym (main.jsx)
// wrzuciliśmy pomiędzy tagi <AuthProvider> ... </AuthProvider>.
// Cały ten plik staje się parametrem {children} w Twoim globalnym stanie!
function App() {
	// 3. DRZEWO ROUTINGU (Deklaratywna nawigacja)
	return (
		<>
			{/* Umieszczamy nasz komponent nawigacyjny (Navbar) na samej górze, aby był widoczny na wszystkich stronach. */}
			<Navbar />

			{/* Routes to inteligentny kontener. Jego zadaniem jest ciągłe obserwowanie
                paska adresu w Twojej przeglądarce. Kiedy adres się zmienia, Routes 
                skanuje wszystkie zdefiniowane wewnątrz Route i szuka pierwszego
                dopasowania. */}
			<Routes>
				{/* DEFINICJA ŚCIEŻKI (Route) */}
				{/* Atrybut 'path' określa ścieżkę w URL (np. http://localhost:5173/). */}
				{/* Atrybut 'element' mówi Reactowi: "Jeśli ścieżka się zgadza, wyrenderuj na ekranie ten komponent". */}
				<Route
					path='/'
					element={
						<ProtectRoute>
							<HomePage />
						</ProtectRoute>
					}
				/>

				{/* Kiedy użytkownik wpisze http://localhost:5173/login (lub zostanie tu przekierowany 
                przez funkcję useNavigate), React zniszczy na ekranie HomePage i narysuje LoginPage. 
                Dzieje się to całkowicie bez odświeżania okna przeglądarki! */}
				<Route
					path='/login'
					element={<LoginPage />}
				/>

				<Route
					path='/register'
					element={<RegisterPage />}
				/>
				<Route
					path='/admin/rooms'
					element={
						<AdminRoute>
							<AdminRoomsPage />
						</AdminRoute>
					}
				/>
				<Route
					path='/admin'
					element={
						<AdminRoute>
							<AdminDashboardPage />
						</AdminRoute>
					}
				/>
				<Route
					path='/admin/users'
					element={
						<AdminRoute>
							<AdminUsersPage />
						</AdminRoute>
					}
				/>
				<Route
					path='/admin/users/:id'
					element={
						<AdminRoute>
							<AdminUserDetailsPage />
						</AdminRoute>
					}
				/>
				<Route
					path='/admin/classes'
					element={
						<AdminRoute>
							<AdminClassesPage />
						</AdminRoute>
					}
				/>
				<Route
					path='/schedule'
					element={
						<ProtectRoute>
							<SchedulePage />
						</ProtectRoute>
					}
				/>
				<Route
					path='/my-reservations'
					element={
						<ProtectRoute>
							<MyReservationsPage />
						</ProtectRoute>
					}
				/>
				<Route
					path='/trainer'
					element={
						<ProtectRoute>
							<TrainerDashboardPage />
						</ProtectRoute>
					}
				/>
			</Routes>
		</>
	);
}

// Eksportujemy nasz główny komponent, aby plik wejściowy (main.jsx) mógł go zaimportować.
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
