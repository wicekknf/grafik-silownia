package net.wiktorlazinski.grafiksilownia.service;

import net.wiktorlazinski.grafiksilownia.models.Member;
import net.wiktorlazinski.grafiksilownia.repository.MemberRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MemberServiceTest {

    @Mock
    private MemberRepository memberRepository;

    @InjectMocks
    private MemberService memberService;

    @Test
    void shouldRegisterNewMember() {
        // GIVEN (Przygotowanie środowiska i danych testowych)
        Member newMember = new Member("Jan", "Kowalski", "jan@example.com", "tajne123", "123456789");
        Member savedMember = new Member("Jan", "Kowalski", "jan@example.com", "tajne123", "123456789");

        // Uczymy naszego "udawanego" technika, co ma zrobić.
        // Mówimy mu: "Kiedy ktoś wywoła na tobie metodę save() z dowolnym obiektem klasy Member, zwróć obiekt savedMember".
        when(memberRepository.save(any(Member.class))).thenReturn(savedMember);

        // WHEN (Faktyczne wywołanie testowanej metody)
        Member result = memberService.registerNewMember(newMember);

        // THEN (Weryfikacja wyników)
        assertNotNull(result);
        assertEquals("Jan Kowalski", result.getName());
        assertEquals("jan@example.com", result.getEmail());

        // Weryfikujemy, czy serwis na pewno (dokładnie 1 raz) wywołał metodę save() z poziomu repozytorium
        verify(memberRepository, times(1)).save(any(Member.class));
    }
}