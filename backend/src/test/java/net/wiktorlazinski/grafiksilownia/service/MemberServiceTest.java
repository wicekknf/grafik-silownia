package net.wiktorlazinski.grafiksilownia.service;

import net.wiktorlazinski.grafiksilownia.models.Member;
import net.wiktorlazinski.grafiksilownia.repository.MemberRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MemberServiceTest {

    @Mock
    private MemberRepository memberRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private MemberService memberService;

    @Test
    void registerNewMember_ShouldRegisterSuccessfully_WhenEmailIsNotTaken() {
        // GIVEN
        Member testMember = new Member();
        testMember.setName("Jan");
        testMember.setLastName("Kowalski");
        testMember.setEmail("test@test.pl");
        testMember.setPassword("mojeHaslo123");
        testMember.setPhone("123456789");

        when(memberRepository.existsByEmail("test@test.pl")).thenReturn(false);
        when(passwordEncoder.encode(testMember.getPassword())).thenReturn("zahaszowane_mojeHaslo123");
        when(memberRepository.save(testMember)).thenReturn(testMember);

        // WHEN
        Member resultMember = memberService.registerNewMember(testMember);

        // THEN
        assertEquals("zahaszowane_mojeHaslo123", resultMember.getPassword());
    }

    @Test
    void registerNewMember_ShouldThrowException_WhenEmailIsTaken() {
        Member testMember = new Member();
        testMember.setName("Jan");
        testMember.setLastName("Kowalski");
        testMember.setEmail("zajety@test.pl");
        testMember.setPassword("mojeHaslo123");
        testMember.setPhone("123456789");

        when(memberRepository.existsByEmail("test@test.pl")).thenReturn(true);
    }
}