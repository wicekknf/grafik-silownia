package net.wiktorlazinski.grafiksilownia.controller;

import jakarta.validation.Valid;
import net.wiktorlazinski.grafiksilownia.models.FitnessRoom;
import net.wiktorlazinski.grafiksilownia.service.FitnessRoomService;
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
    public FitnessRoom createRoom(@Valid @RequestBody FitnessRoom fitnessRoom) {
        return fitnessRoomService.createFitnessRoom(fitnessRoom);
    }

    @GetMapping
    public List<FitnessRoom> getAllFitnessRooms() {
        return fitnessRoomService.getAllFitnessRoom();
    }

    @DeleteMapping("/{id}")
    public void deleteRoom(@PathVariable Long id) {
        fitnessRoomService.deleteFitnessRoom(id);
    }

    @PatchMapping("/{id}")
    public FitnessRoom updateRoom(@RequestBody FitnessRoom fitnessRoom, @PathVariable Long id) {
        return fitnessRoomService.updateFitnessRoom(id, fitnessRoom);
    }

    @GetMapping("/{id}")
    public FitnessRoom getRoomById(@PathVariable Long id) {
        return fitnessRoomService.getFitnessRoomById(id);
    }
}
