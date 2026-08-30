package net.wiktorlazinski.grafiksilownia.service;

import jakarta.transaction.Transactional;
import net.wiktorlazinski.grafiksilownia.models.FitnessClass;
import net.wiktorlazinski.grafiksilownia.models.Member;
import net.wiktorlazinski.grafiksilownia.models.Reservation;
import net.wiktorlazinski.grafiksilownia.ReservationStatus;
import net.wiktorlazinski.grafiksilownia.repository.FitnessClassRepository;
import net.wiktorlazinski.grafiksilownia.repository.MemberRepository;
import net.wiktorlazinski.grafiksilownia.repository.ReservationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.ZonedDateTime;
import java.util.List;

@Service
public class ReservationService {
    private final ReservationRepository reservationRepository;
    private final MemberRepository memberRepository;
    private final FitnessClassRepository fitnessClassRepository;

    public ReservationService(ReservationRepository reservationRepository, MemberRepository memberRepository, FitnessClassRepository fitnessClassRepository) {
        this.reservationRepository = reservationRepository;
        this.memberRepository = memberRepository;
        this.fitnessClassRepository = fitnessClassRepository;
    }


    // Funkcja tworząca rezerwację
    @Transactional
    public Reservation createReservation(Reservation newReservation, UserDetails userDetails) {
        // 1. Wyciągamy z bazy osobę, która fizycznie wywołuje ten endpoint
        Member loggedInMember = memberRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Użytkownik z tokena nie znaleziony"));
        // 2. Sprawdzamy, czy to administrator
        boolean isAdmin = userDetails.getAuthorities().stream().anyMatch(u -> u.getAuthority().equals("ROLE_ADMIN"));
        // 3. Bezpieczne przypisanie klienta do rezerwacji
        if (isAdmin && newReservation.getMember() != null) {
            // Jeśli admin wskazał w JSON-ie konkretnego klienta -> walidujemy go i przypisujemy
            newReservation.setMember(getValidatedMember(newReservation.getMember()));
        } else {
            // Zwykły klient ZAWSZE rezerwuje dla siebie (ignorujemy to, co ewentualnie podał w JSON-ie)
            newReservation.setMember(loggedInMember);
        }
        if(newReservation.getFitnessClass()!=null){
            newReservation.setFitnessClass(getValidatedFitnessClass(newReservation.getFitnessClass()));
        } else {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "fitnessClass is null");
        }
        if(newReservation.getFitnessClass().getMaxParticipants() <= reservationRepository.countByFitnessClassAndReservationStatus(newReservation.getFitnessClass(), ReservationStatus.ACTIVE)){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Maksymalna ilość uczestników została osiągnięta");
        }
        newReservation.setReservationStatus(ReservationStatus.ACTIVE);
        newReservation.setBookingTime(ZonedDateTime.now());
        return reservationRepository.save(newReservation);
    }

    // Funkcja anulująca rezerwację
    @Transactional
    public Reservation cancelReservation(Long id, UserDetails userDetails) {
        Reservation reservationToCancel = reservationRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "reservation not found"));
        if(reservationToCancel.getReservationStatus()==ReservationStatus.CANCELLED){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Rezerwacja anulowana");
        } else {
            if(reservationToCancel.getMember().getEmail().equals(userDetails.getUsername()) || userDetails.getAuthorities().stream().anyMatch(u -> u.getAuthority().equals("ROLE_ADMIN"))) {
                reservationToCancel.setReservationStatus(ReservationStatus.CANCELLED);
            } else {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Użytkownik nie jest uprawniony do anulowania");
            }
        }
        return reservationToCancel;
    }

    // Funkcja zwracająca listę wszystkich rezerwacji uczestnika
    public List<Reservation> getReservationByMember(Long memberId, UserDetails userDetails) {
        if(memberId == null){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "member is null");
        } else  {
            Member member = memberRepository.findById(memberId).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Użytkownik nie znaleziony"));
            if (member.getEmail().equals(userDetails.getUsername()) || userDetails.getAuthorities().stream().anyMatch(u -> u.getAuthority().equals("ROLE_ADMIN"))) {
                return reservationRepository.findByMemberId(memberId);
            } else {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Użytkownik nie jest uprawniony");
            }
        }
    }

    // Funkcja zwracająca rezerwację po id
    public List<Reservation> getReservationsByClass(Long classId) {
        // Zwraca tylko aktywne rezerwacje dla konkretnych zajęć
        return reservationRepository.findByFitnessClassIdAndReservationStatus(classId, ReservationStatus.ACTIVE);
    }

    private Member getValidatedMember(Member member){
        return memberRepository.findById(member.getId()).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono użytkownika"));
    }

    private FitnessClass getValidatedFitnessClass(FitnessClass fitnessClass){
        return fitnessClassRepository.findById(fitnessClass.getId()).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono zajęć"));
    }
}
