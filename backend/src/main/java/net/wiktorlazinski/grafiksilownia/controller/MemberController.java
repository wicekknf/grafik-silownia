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

    @DeleteMapping("/{id}")
    public void deactiveMember(@PathVariable Long id,@AuthenticationPrincipal UserDetails userDetails) {
        memberService.deactiveMember(id, userDetails);
    }

    @PatchMapping("/{id}")
    public Member updateMember(@PathVariable Long id, @RequestBody Member newMember, @AuthenticationPrincipal UserDetails userDetails) {
        return memberService.updateMember(id, newMember, userDetails);
    }



}
