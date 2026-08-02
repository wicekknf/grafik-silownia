package net.wiktorlazinski.grafiksilownia.repository;

import net.wiktorlazinski.grafiksilownia.models.Membership;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MembershipRepository extends JpaRepository<Membership, Long> {
    List<Membership> findByMemberEmail(String memberEmail);
}
