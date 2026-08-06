package net.wiktorlazinski.grafiksilownia.repository;

import net.wiktorlazinski.grafiksilownia.models.FitnessRoom;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FitnessRoomRepository extends JpaRepository<FitnessRoom, Long> {
}
