package net.wiktorlazinski.grafiksilownia.models;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import net.wiktorlazinski.grafiksilownia.ReservationStatus;

import java.time.ZonedDateTime;

@Entity
public class Reservation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne
    private Member member;
    @ManyToOne
    private FitnessClass fitnessClass;
    @NotNull
    private ZonedDateTime bookingTime;
    @NotNull
    @Enumerated(EnumType.STRING)
    private ReservationStatus reservationStatus;

    public Reservation() {
    }

    public Reservation(Long id, Member member, FitnessClass fitnessClass, ZonedDateTime bookingTime, ReservationStatus reservationStatus) {
        this.id = id;
        this.member = member;
        this.fitnessClass = fitnessClass;
        this.bookingTime = bookingTime;
        this.reservationStatus = reservationStatus;
    }

    public Long getId() {
        return id;
    }

    public Member getMember() {
        return member;
    }

    public void setMember(Member member) {
        this.member = member;
    }

    public FitnessClass getFitnessClass() {
        return fitnessClass;
    }

    public void setFitnessClass(FitnessClass fitnessClass) {
        this.fitnessClass = fitnessClass;
    }

    public ZonedDateTime getBookingTime() {
        return bookingTime;
    }

    public void setBookingTime(ZonedDateTime bookingTime) {
        this.bookingTime = bookingTime;
    }

    public ReservationStatus getReservationStatus() {
        return reservationStatus;
    }

    public void setReservationStatus(ReservationStatus reservationStatus) {
        this.reservationStatus = reservationStatus;
    }
}
