package net.wiktorlazinski.grafiksilownia.repository;

import net.wiktorlazinski.grafiksilownia.models.FitnessClass;
import net.wiktorlazinski.grafiksilownia.models.Reservation;
import net.wiktorlazinski.grafiksilownia.ReservationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReservationRepository extends JpaRepository<Reservation, Long> {
    int countByFitnessClassAndReservationStatus(FitnessClass fitnessClass, ReservationStatus reservationStatus);
    List<Reservation> findByMemberId(Long memberId);
    List<Reservation> findByFitnessClassIdAndReservationStatus(Long fitnessClassId, ReservationStatus reservationStatus);
}

