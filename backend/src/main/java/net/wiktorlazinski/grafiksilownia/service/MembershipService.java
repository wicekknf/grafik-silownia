package net.wiktorlazinski.grafiksilownia.service;

import jakarta.transaction.Transactional;
import net.wiktorlazinski.grafiksilownia.models.Member;
import net.wiktorlazinski.grafiksilownia.models.Membership;
import net.wiktorlazinski.grafiksilownia.repository.MemberRepository;
import net.wiktorlazinski.grafiksilownia.repository.MembershipRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class MembershipService {
    private final MembershipRepository membershipRepository;
    private final MemberRepository memberRepository;

    public MembershipService(MembershipRepository membershipRepository, MemberRepository memberRepository) {
        this.membershipRepository = membershipRepository;
        this.memberRepository = memberRepository;
    }

    // Funkcja dodająca karnet
    @Transactional
    public Membership addMembership(Membership membership, UserDetails userDetails) {
        if(userDetails.getAuthorities().stream().anyMatch(u -> u.getAuthority().equals("ROLE_ADMIN"))) {
            if(membership.getMember() != null){
                membership.setMember(getMemberById(membership.getMember().getId()));
            } else{
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Karnet musi mieć przypisanego klienta");
            }
            return membershipRepository.save(membership);
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień");
        }
    }

    // Funkcja zwracająca wszystkie karnety
    public List<Membership> getAllMembership(UserDetails userDetails) {
        if(userDetails.getAuthorities().stream().anyMatch(u -> u.getAuthority().equals("ROLE_ADMIN"))) {
            return membershipRepository.findAll();
        } else {
            return membershipRepository.findByMemberEmail(userDetails.getUsername());
        }
    }

    // Funkcja zwracająca pojedyńczy karnet
    public Membership getMembershipById(Long id, UserDetails userDetails) {
        Membership membership = membershipRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono karnetu"));
        if(membership.getMember().getEmail().equals(userDetails.getUsername()) || userDetails.getAuthorities().stream().anyMatch(u -> u.getAuthority().equals("ROLE_ADMIN"))) {
            return membership;
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień do tego karnetu");
        }
    }

    // Funkcja deaktywująca karnet
    @Transactional
    public void deactiveMembershipById(Long id, UserDetails userDetails) {
        if(userDetails.getAuthorities().stream().anyMatch(u -> u.getAuthority().equals("ROLE_ADMIN"))) {
            Membership memshipToDeactive = membershipRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono karnetu"));
            memshipToDeactive.setActive(false);
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień do deaktywacji karnetu");
        }
    }

    // Funkcja aktualizująca karnet
    @Transactional
    public Membership updateMembership(Long id, Membership membership, UserDetails userDetails) {
        Membership existingMembership = membershipRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono karnetu"));
        if(userDetails.getAuthorities().stream().anyMatch(u -> u.getAuthority().equals("ROLE_ADMIN")) ) {
            if(membership.getTypeOfMembership()!=null) {
                existingMembership.setTypeOfMembership(membership.getTypeOfMembership());
            }
            if(membership.getExpirationDate()!=null) {
                existingMembership.setExpirationDate(membership.getExpirationDate());
            }
            if(membership.getMember()!=null) {
                existingMembership.setMember(getMemberById(membership.getMember().getId()));
            }
            return existingMembership;
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień do edycji karnetu");
        }
    }



    // Funkcja zwracająca pełen obiekt użytkownika
    private Member getMemberById(Long id){
        return memberRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono użytkownika"));
    }



}
