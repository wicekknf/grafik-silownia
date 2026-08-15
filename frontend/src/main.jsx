// 1. IMPORTY SILNIKA REACTA
// StrictMode to narzędzie diagnostyczne dla developerów.
import { StrictMode } from "react";
// createRoot to funkcja z nowej architektury React 18, służąca do inicjalizacji wirtualnego drzewa DOM.
import { createRoot } from "react-dom/client";

// Globalny arkusz stylów.
import "./index.css";

// Importujemy nasz główny węzeł aplikacji, który przed chwilą analizowaliśmy.
import App from "./App.jsx";

// Importujemy wbudowanego Providera z biblioteki rutera.
import { BrowserRouter } from "react-router-dom";

// Importujemy naszego autorskiego Providera do zarządzania stanem globalnym.
import { AuthProvider } from "./context/AuthContext.jsx";

// 2. INICJALIZACJA SILNIKA
// document.getElementById("root") szuka w Twoim fizycznym pliku index.html 
// pustego tagu <div id="root"></div>. To jest ten "most" łączący HTML z Reactem.
// Następnie wywołujemy metodę .render(), która mówi: "Wstrzyknij tu całą moją aplikację".
createRoot(document.getElementById("root")).render(
    
    // 3. ARCHITEKTURA WARSTWOWA (Wrapper Pattern / Kompozycja)
    // Zauważ, że komponenty układają się tutaj w hierarchię zagnieżdżoną, 
    // gdzie każdy zewnętrzny komponent rozszerza możliwości komponentów wewnętrznych.
    
    // Warstwa 1: StrictMode
    // Narzędzie środowiska deweloperskiego. Wymusza na Reakcie podwójne renderowanie 
    // komponentów (tylko na Twoim komputerze, nie na produkcji!), aby upewnić się, 
    // że nie napisałeś kodu z tzw. "efektami ubocznymi" (Side Effects).
    <StrictMode>
        
        {/*// Warstwa 2: BrowserRouter
        // Narzędzie nawigacyjne. Nadaje wszystkim zagnieżdżonym w nim komponentom 
        // dostęp do API historii przeglądarki (History API). Dzięki temu Routes
        // w pliku App.jsx wie, jaki jest aktualny adres URL i może nim sterować.*/}
        <BrowserRouter>
            
            {/*// Warstwa 3: Twój AuthProvider
            // Nasz globalny sejf poświadczeń. Ponieważ otacza on komponent App, 
            // KAŻDY element wyrenderowany wewnątrz aplikacji będzie miał dostęp 
            // do stanu `credentials` oraz funkcji `login` i `logout` poprzez useContext.*/}
            <AuthProvider>
                
                {/* // Warstwa 4: Rdzeń Aplikacji
                // Twój główny plik ruterów. To tutaj podejmujemy decyzję, 
                // który widok ostatecznie zostanie narysowany na ekranie użytkownika.*/}
                <App />
                
            </AuthProvider>
            
        </BrowserRouter>
        
    </StrictMode>,
);