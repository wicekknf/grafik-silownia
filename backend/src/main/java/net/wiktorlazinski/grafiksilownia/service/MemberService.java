package net.wiktorlazinski.grafiksilownia.service;

import jakarta.transaction.Transactional;
import net.wiktorlazinski.grafiksilownia.Role;
import net.wiktorlazinski.grafiksilownia.models.Member;
import net.wiktorlazinski.grafiksilownia.repository.MemberRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class MemberService {
    private final MemberRepository memberRepository;
    private final PasswordEncoder passwordEncoder;



    public MemberService(MemberRepository memberRepository, PasswordEncoder passwordEncoder) {
        this.memberRepository = memberRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Funkcja tworząca nowego użytkownika
    @Transactional
    public Member registerNewMember(Member newMember){
        if(memberRepository.existsByEmail(newMember.getEmail())){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Użytkownik o tym adresie email już istnieje");
        }
        String hashedPassowrd = passwordEncoder.encode(newMember.getPassword());
        newMember.setPassword(hashedPassowrd);

        return memberRepository.save(newMember);
    }

    // Funkcja zwracająca zalogowanego użytkownika
    public Member getLoggedInMember(UserDetails userDetails){
        return memberRepository.findByEmail(userDetails.getUsername()).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono użytkownika"));
    }

    // Funkcja zwracająca wszystkich użytkowników
    public List<Member> getAllMembers(UserDetails userDetails) {
        if(userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
            return memberRepository.findAll();
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień");
        }
    }



    // Funkcja deaktywująca użytkownika
    @Transactional
    public void deactiveMember(Long id, UserDetails userDetails) {
        Member deactiveMember = memberRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono użytkownika"));
        if(userDetails.getUsername().equals(deactiveMember.getEmail()) || userDetails.getAuthorities().stream().anyMatch(u -> u.getAuthority().equals("ROLE_ADMIN"))) {
            deactiveMember.setAccountActive(false);
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień do deaktywacji konta");
        }
    }

    //Funkcja aktywująca konto
    @Transactional
    public void activateMember(Long id, UserDetails userDetails) {
        Member activeMember = memberRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono użytkownika"));
        if(userDetails.getUsername().equals(activeMember.getEmail()) || userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
            activeMember.setAccountActive(true);
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień do aktywacji konta");
        }
    }

    // Funkcja aktualizująca użytkownika
    @Transactional
    public Member updateMember(Long id, Member updateMember, UserDetails userDetails) {
        Member existingMember = memberRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono klienta o podanym ID"));
        if(existingMember.getEmail().equals(userDetails.getUsername()) || userDetails.getAuthorities().stream().anyMatch(u -> u.getAuthority().equals("ROLE_ADMIN"))) {
            if(updateMember.getName()!=null){
                existingMember.setName(updateMember.getName());
            }
            if(updateMember.getLastName()!=null){
                existingMember.setLastName(updateMember.getLastName());
            }
            if (updateMember.getPhone()!=null){
                existingMember.setPhone(updateMember.getPhone());
            }
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień do zmian");
        }
        return  existingMember;
    }

    // FUNKCJA DO USTAWIANIA ROLI
    @Transactional
    public Member setRole(Long id, Member updateMember,  UserDetails userDetails) {
        Member existingMember = memberRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono użytkownika"));
        if(userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
            if(updateMember.getRole()!=null){
                existingMember.setRole(updateMember.getRole());
            }
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień do zmian");
        }
        return existingMember;
    }

    //FUNKCJA DO USTAWIANIA KONTA
    @Transactional
    public Member setAccount(Long id, Member updateMember, UserDetails userDetails) {
        Member existMember = memberRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono użytkownika"));
        if(userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))){
            if (updateMember.getAccountBalance()!=null){
                existMember.setAccountBalance(updateMember.getAccountBalance());
            }
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień do zmian");
        }
        return existMember;
    }
}
