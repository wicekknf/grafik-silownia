# GrafikSilownia 🏋️‍♂️

Kompleksowa aplikacja backendowa do zarządzania systemem rezerwacji, grafikiem zajęć oraz bazą klientów w nowoczesnej siłowni. Projekt realizowany jako aplikacja komercyjno-akademicka.

## 🚀 O projekcie
**GrafikSilownia** to system typu backend-first, zaprojektowany z myślą o bezpieczeństwie, wydajności oraz elastyczności. Aplikacja realizuje pełny cykl operacyjny klasycznej siłowni: od rejestracji użytkowników i zarządzania karnetami, przez rezerwację miejsc na zajęciach grupowych, aż po zaawansowaną kontrolę dostępności sal treningowych.

## 🛠️ Stos technologiczny
* **Język:** Java (JDK 17+)
* **Framework:** Spring Boot (Spring Web, Spring Data JPA, Spring Security, Validation)
* **Baza danych:** PostgreSQL
* **Zarządzanie bazą i migracje:** Hibernate / JPA (zoptymalizowane pod kątem mechanizmu *Dirty Checking* i transakcyjności)
* **Bezpieczeństwo:** Spring Security (HTTP Basic, autoryzacja oparte na rolach RBAC i weryfikacja uprawnień na poziomie instancji)
* **Narzędzia:** Maven, Git, IntelliJ IDEA

## 📂 Architektura i Główne Moduły
Projekt został podzielony na niezależne, spójne domeny biznesowe:
* **Member (Użytkownicy/Klienci):** Obsługa rejestracji, bezpiecznego haszowania haseł (`PasswordEncoder`), ról (`ROLE_ADMIN`, `ROLE_TRAINER`, `ROLE_MEMBER`) oraz mechanizmu miękkiego usuwania konta (*soft-delete*).
* **FitnessRoom (Sale Treningowe):** Zarządzanie przestrzenią siłowni i kontrola pojemności sal.
* **FitnessClass (Zajęcia Grupowe):** Harmonogram zajęć, przypisywanie wykwalifikowanych trenerów oraz walidacja limitów uczestników.
* **Membership (Karnety):** Nadzór nad aktywnością i ważnością subskrypcji klientów.
* **Reservation (Rezerwacje):** System zapisów na zajęcia grupowe z pełną walidacją konfliktów terminowych, limitów miejsc oraz możliwością anulowania.

## 🔒 Bezpieczeństwo i Dobre Praktyki Architektoniczne
* **Role-Based Access Control (RBAC):** Restrykcyjne zabezpieczenie endpointów na poziomie `SecurityFilterChain` oraz weryfikacja uprawnień na poziomie instancji (ochrona przed lukami IDOR).
* **Świadome Zarządzanie Transakcjami:** Precyzyjne użycie adnotacji `@Transactional` (optymalizacja metod odczytu GET bez narzutu proxy oraz wykorzystanie mechanizmu *Hibernate Dirty Checking* przy operacjach PATCH/DELETE).
* **Globalna Obsługa Błędów:** Dedykowana klasa `@RestControllerAdvice` przechwytująca błędy walidacji (`@Valid`), wyjątki biznesowe (`ResponseStatusException`) oraz awarie serwera.

## 🔮 Plany Rozwoju (Roadmap)
* [ ] Wdrożenie testów jednostkowych i integracyjnych (JUnit & Mockito).
* [ ] Konteneryzacja aplikacji przy użyciu **Docker / Docker Compose**.
* [ ] Implementacja warstwy frontendowej w oparciu o **React**.
