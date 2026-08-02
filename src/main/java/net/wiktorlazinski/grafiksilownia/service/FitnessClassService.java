package net.wiktorlazinski.grafiksilownia.service;

import jakarta.transaction.Transactional;
import net.wiktorlazinski.grafiksilownia.models.FitnessClass;
import net.wiktorlazinski.grafiksilownia.models.FitnessRoom;
import net.wiktorlazinski.grafiksilownia.models.Member;
import net.wiktorlazinski.grafiksilownia.Role;
import net.wiktorlazinski.grafiksilownia.repository.FitnessClassRepository;
import net.wiktorlazinski.grafiksilownia.repository.FitnessRoomRepository;
import net.wiktorlazinski.grafiksilownia.repository.MemberRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class FitnessClassService {
    private final FitnessClassRepository fitnessClassRepository;
    private final MemberRepository memberRepository;
    private final FitnessRoomRepository fitnessRoomRepository;

    public FitnessClassService(FitnessClassRepository fitnessClassRepository, MemberRepository memberRepository, FitnessRoomRepository fitnessRoomRepository) {
        this.fitnessClassRepository = fitnessClassRepository;
        this.memberRepository = memberRepository;
        this.fitnessRoomRepository = fitnessRoomRepository;
    }

    // funkcja tworząca nowe zajęcia
    @Transactional
    public FitnessClass createFitnessClass(FitnessClass newFitnessClass, UserDetails userDetails) {
        if(userDetails.getAuthorities().stream().anyMatch(u -> u.getAuthority().equals("ROLE_ADMIN"))) {
            newFitnessClass.setTrainer(getValidatedTrainer(newFitnessClass.getTrainer()));
            if(newFitnessClass.getFitnessRoom() != null){
                newFitnessClass.setFitnessRoom(getValidatedRoom(newFitnessClass.getFitnessRoom(), newFitnessClass.getMaxParticipants()));
                newFitnessClass.setActiveClass(true);
            } else {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nie podano sali ćwiczeń");
            }
            return fitnessClassRepository.save(newFitnessClass);
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień do tworzenia zajęć");
        }
    }

    // funkcja zwracająca wszystkie zajęcia
    public List<FitnessClass> getAllFitnessClass(UserDetails userDetails) {
        if(userDetails.getAuthorities().stream().anyMatch(u -> u.getAuthority().equals("ROLE_ADMIN"))) {
            return fitnessClassRepository.findAll();
        } else {
            return fitnessClassRepository.findByIsActiveClassTrue();
        }
    }

    // funkcja zwracająca pojedyńcze zajęcia po id
    public FitnessClass getFitnessClassById(Long id, UserDetails userDetails) {
        if(userDetails.getAuthorities().stream().anyMatch(u -> u.getAuthority().equals("ROLE_ADMIN"))) {
            return fitnessClassRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono zajęć"));
        } else {
            return fitnessClassRepository.findByIdAndIsActiveClassTrue(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono zajęć (lub zostały one odwołane)"));
        }
    }

    // funkcja usuwająca zajęcia po id
    @Transactional
    public void deactiveFitnessClassById(Long id, UserDetails userDetails) {
        FitnessClass fitnessClassToDeactive = fitnessClassRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono zajęć"));
        if(userDetails.getAuthorities().stream().anyMatch(u -> u.getAuthority().equals("ROLE_ADMIN"))) {
            fitnessClassToDeactive.setActiveClass(false);
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień do deaktywacji zajęć");
        }
    }

    // funkcja aktualizująca zajęcia po id
    @Transactional
    public FitnessClass updateFitnessClass(Long id, FitnessClass updatedFitnessClass, UserDetails userDetails) {
        if(userDetails.getAuthorities().stream().anyMatch(u -> u.getAuthority().equals("ROLE_ADMIN"))) {
            FitnessClass existingFitnessClass = fitnessClassRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono zajęć"));
            if(updatedFitnessClass.getNameClass()!=null){
                existingFitnessClass.setNameClass(updatedFitnessClass.getNameClass());
            }
            if(updatedFitnessClass.getDurationInMinutes()!=0){
                existingFitnessClass.setDurationInMinutes(updatedFitnessClass.getDurationInMinutes());
            }
            if(updatedFitnessClass.getMaxParticipants()!=0){
                existingFitnessClass.setMaxParticipants(updatedFitnessClass.getMaxParticipants());
            }
            if(updatedFitnessClass.getStartTime()!=null){
                existingFitnessClass.setStartTime(updatedFitnessClass.getStartTime());
            }
            if(updatedFitnessClass.getTrainer()!=null){
                existingFitnessClass.setTrainer(getValidatedTrainer(updatedFitnessClass.getTrainer()));
            }
            if(updatedFitnessClass.getFitnessRoom()!=null){
                existingFitnessClass.setFitnessRoom(getValidatedRoom(updatedFitnessClass.getFitnessRoom(), existingFitnessClass.getMaxParticipants()));
            }
            return existingFitnessClass;
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień do edycji zajęć");
        }
    }

    // Funkcja zwracająca pokój po waldacji
    private FitnessRoom getValidatedRoom(FitnessRoom roomFromRequest, int requestParticipants) {
        FitnessRoom validRoom = fitnessRoomRepository.findById(roomFromRequest.getId()).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono sali"));
        if(validRoom.getCapacity() < requestParticipants){
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Nowa sala ma za mało miejsc");
        }
        return validRoom;
    }

    // Funkcja zwracająca trenera po weryfikacji użytkownika czy jest trenerem
        private Member getValidatedTrainer(Member member){
            Member newTrainer = memberRepository.findById(member.getId()).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono trenera"));
            if(!newTrainer.getRole().equals(Role.TRAINER)){
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Prowadzący musi być trenerem");
            }
            return newTrainer;
        }

}
