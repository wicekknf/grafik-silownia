package net.wiktorlazinski.grafiksilownia.repository;

import net.wiktorlazinski.grafiksilownia.Role;
import net.wiktorlazinski.grafiksilownia.models.Member;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface MemberRepository extends JpaRepository<Member, Long> {
    boolean existsByEmail(String email);
    Optional<Member> findByEmail(String email);
//    Optional<Member> findByRole(Role role);
}
