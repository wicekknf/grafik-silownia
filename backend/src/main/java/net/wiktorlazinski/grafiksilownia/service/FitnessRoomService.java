package net.wiktorlazinski.grafiksilownia.service;

import jakarta.transaction.Transactional;
import net.wiktorlazinski.grafiksilownia.models.FitnessRoom;
import net.wiktorlazinski.grafiksilownia.repository.FitnessRoomRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class FitnessRoomService {
    private final FitnessRoomRepository fitnessRoomRepository;

    public FitnessRoomService(FitnessRoomRepository fitnessRoomRepository) {
        this.fitnessRoomRepository = fitnessRoomRepository;
    }

    // Funkcja tworząca salę treningową
    @Transactional
    public FitnessRoom createFitnessRoom(FitnessRoom newFitnessRoom, UserDetails userDetails) {
        if(userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
            return fitnessRoomRepository.save(newFitnessRoom);
        }else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień");
        }

    }

    // Funkcja zwracająca wszystkie sale treningowe
    public List<FitnessRoom> getAllFitnessRoom() {
        return fitnessRoomRepository.findAll();
    }

    // Funkcja usuwająca salę
    @Transactional
    public void deleteFitnessRoom(Long id, UserDetails userDetails) {

        if(userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
            if(!fitnessRoomRepository.existsById(id)) {
                throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono sali ćwiczeń");
            }
            fitnessRoomRepository.deleteById(id);
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień");
        }

    }

    // Funkcja aktualizująca salę
    @Transactional
    public FitnessRoom updateFitnessRoom(Long id, FitnessRoom newFitnessRoom, UserDetails userDetails) {
        if(userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
            FitnessRoom existingFitnessRoom = fitnessRoomRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono sali ćwiczeń"));
            if(newFitnessRoom.getRoomName() != null) {
                existingFitnessRoom.setRoomName(newFitnessRoom.getRoomName());
            }
            if(newFitnessRoom.getCapacity() != 0) {
                existingFitnessRoom.setCapacity(newFitnessRoom.getCapacity());
            }
            return existingFitnessRoom;
        } else {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Brak uprawnień");
        }

    }

    // Funkcja pobierająca pojedyńczy pokój
    public FitnessRoom getFitnessRoomById(Long id) {
        return fitnessRoomRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Nie znaleziono sali ćwiczeń"));
    }
}
