package net.wiktorlazinski.grafiksilownia.repository;

import net.wiktorlazinski.grafiksilownia.models.FitnessClass;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface FitnessClassRepository extends JpaRepository<FitnessClass, Long> {
    List<FitnessClass> findByIsActiveClassTrue();
    Optional<FitnessClass> findByIdAndIsActiveClassTrue(Long id);
}
