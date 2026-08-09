package net.wiktorlazinski.grafiksilownia.controller;

import net.wiktorlazinski.grafiksilownia.models.Membership;
import net.wiktorlazinski.grafiksilownia.service.MembershipService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/memberships")
public class MembershipController {
    private final MembershipService membershipService;
//    @Autowired
    public MembershipController(MembershipService membershipService) {
        this.membershipService = membershipService;
    }

    // Tworzenie karnetu
    @PostMapping()
    public Membership createMembership(@RequestBody Membership membership, @AuthenticationPrincipal UserDetails userDetails) {
        return membershipService.addMembership(membership, userDetails);
    }

    // Zwracanie listy karnetów
    @GetMapping()
    public List<Membership> getAllMembership(@AuthenticationPrincipal UserDetails userDetails) {
        return membershipService.getAllMembership(userDetails);
    }

    // Pobieranie pojedyńczego członkostwa za pomocą id
    @GetMapping("/{id}")
    public Membership getMembershipById(@PathVariable Long id,  @AuthenticationPrincipal UserDetails userDetails) {
        return membershipService.getMembershipById(id, userDetails);
    }

    // Deaktywacja karnetu na podstawie id
    @DeleteMapping("/{id}")
    public void deleteMembershipById(@PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        membershipService.deactiveMembershipById(id, userDetails);
    }

    // Aktualizacja karnetu
    @PatchMapping("/{id}")
    public Membership updateMembershipById(@PathVariable Long id, @RequestBody Membership membership, @AuthenticationPrincipal UserDetails userDetails) {
        return membershipService.updateMembership(id, membership, userDetails);
    }

}
