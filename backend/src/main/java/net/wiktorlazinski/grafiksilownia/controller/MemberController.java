package net.wiktorlazinski.grafiksilownia.controller;

import jakarta.validation.Valid;
import net.wiktorlazinski.grafiksilownia.models.Member;
import net.wiktorlazinski.grafiksilownia.service.MemberService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/members")
public class MemberController {
    private final MemberService memberService;

    public MemberController (MemberService memberService) {
        this.memberService = memberService;
    }

    //endpoint wywołujący funkcję tworzenia użytkownika
    @PostMapping
    public Member createMember(@Valid @RequestBody Member newMember) {
        return memberService.registerNewMember(newMember);
    }

    //endpoint zwracający wszystkich użytkowników
    @GetMapping
    public List<Member> getAllMembers(@AuthenticationPrincipal UserDetails userDetails) {
        return memberService.getAllMembers(userDetails);
    }

    //zwracanie zalogowanego użytkownika
    @GetMapping("/user")
    public Member getLoggedInMember(@AuthenticationPrincipal UserDetails userDetails) {
        return memberService.getLoggedInMember(userDetails);
    }

    // deaktywacja konta
    @DeleteMapping("/{id}")
    public void deactiveMember(@PathVariable Long id,@AuthenticationPrincipal UserDetails userDetails) {
        memberService.deactiveMember(id, userDetails);
    }

    // aktualizacja danych użytkownika
    @PatchMapping("/{id}")
    public Member updateMember(@PathVariable Long id, @RequestBody Member newMember, @AuthenticationPrincipal UserDetails userDetails) {
        return memberService.updateMember(id, newMember, userDetails);
    }

    // przypisywanie roli przez admina
    @PatchMapping("/role/{id}")
    public Member setRole(@PathVariable Long id, @RequestBody Member newRoleMember ,@AuthenticationPrincipal UserDetails userDetails) {
        return memberService.setRole(id, newRoleMember, userDetails);
    }

    // ustawianie balansu konta użytkownika przez admina
    @PatchMapping("/account/{id}")
    public Member setAccount(@PathVariable Long id, @RequestBody Member newMember, @AuthenticationPrincipal UserDetails userDetails) {
        return memberService.setAccount(id, newMember, userDetails);
    }

    // aktywacja konta przez administratora
    @PatchMapping("/activate/{id}")
    public void activateMember(@PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        memberService.activateMember(id, userDetails);
    }

//    @GetMapping("/me")
//    public Member getCurrentUser(@AuthenticationPrincipal UserDetails userDetails) {
//        // Zakładam, że w serwisie masz metodę szukającą po emailu, skoro email to Twój login
//        return memberService.findByEmail(userDetails.getUsername());
//    }

}
