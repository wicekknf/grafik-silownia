package net.wiktorlazinski.grafiksilownia.controller;

import net.wiktorlazinski.grafiksilownia.models.Reservation;
import net.wiktorlazinski.grafiksilownia.service.ReservationService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reservations")
public class ReservationController {
    private final ReservationService reservationService;

    public ReservationController(ReservationService reservationService) {
        this.reservationService = reservationService;
    }

    // Tworzenie rezerwacji
    @PostMapping
    public Reservation createReservation(@RequestBody Reservation reservation, @AuthenticationPrincipal UserDetails userDetails) {
        return reservationService.createReservation(reservation, userDetails);
    }

    // Anulowanie rezerwacji
    @DeleteMapping("/{id}")
    public Reservation cancelReservation (@PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        return reservationService.cancelReservation(id, userDetails);
    }

    // Zwracanie listy rezerwacji użytkownika
    @GetMapping("/member/{memberId}")
    public List<Reservation> getReservationByMemberId(@PathVariable Long memberId, @AuthenticationPrincipal UserDetails userDetails) {
        return reservationService.getReservationByMember(memberId, userDetails);
    }

    // Zwracanie rezerwacji po ID
    @GetMapping("/class/{classId}")
    public ResponseEntity<List<Reservation>> getReservationsByClass(@PathVariable Long classId) {
        return ResponseEntity.ok(reservationService.getReservationsByClass(classId));
    }

}
