package net.wiktorlazinski.grafiksilownia.controller;

import jakarta.validation.Valid;
import net.wiktorlazinski.grafiksilownia.models.FitnessRoom;
import net.wiktorlazinski.grafiksilownia.service.FitnessRoomService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rooms")
public class FitnessRoomController {
    private final FitnessRoomService fitnessRoomService;

    public FitnessRoomController(FitnessRoomService fitnessRoomService) {
        this.fitnessRoomService = fitnessRoomService;
    }

    @PostMapping
    public FitnessRoom createRoom(@Valid @RequestBody FitnessRoom fitnessRoom, @AuthenticationPrincipal UserDetails userDetails) {
        return fitnessRoomService.createFitnessRoom(fitnessRoom, userDetails);
    }

    @GetMapping
    public List<FitnessRoom> getAllFitnessRooms() {
        return fitnessRoomService.getAllFitnessRoom();
    }

    @DeleteMapping("/{id}")
    public void deleteRoom(@PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        fitnessRoomService.deleteFitnessRoom(id, userDetails);
    }

    @PatchMapping("/{id}")
    public FitnessRoom updateRoom(@RequestBody FitnessRoom fitnessRoom, @PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        return fitnessRoomService.updateFitnessRoom(id, fitnessRoom, userDetails);
    }

    @GetMapping("/{id}")
    public FitnessRoom getRoomById(@PathVariable Long id) {
        return fitnessRoomService.getFitnessRoomById(id);
    }
}
