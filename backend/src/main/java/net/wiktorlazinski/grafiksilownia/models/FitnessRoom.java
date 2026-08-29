package net.wiktorlazinski.grafiksilownia.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

@Entity
public class FitnessRoom {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Nazwa sali jest wymagana")
    private String roomName;

    @Min(value = 1, message = "Maksymalna pojemność sali musi wynosić conajmniej 1")
    private Integer capacity;

    public FitnessRoom() {
    }

    public FitnessRoom(String roomName, Integer capacity) {
        this.roomName = roomName;
        this.capacity = capacity;
    }

    public Long getId() {
        return id;
    }

    public String getRoomName() {
        return roomName;
    }

    public void setRoomName(String roomName) {
        this.roomName = roomName;
    }

    public Integer getCapacity() {
        return capacity;
    }

    public void setCapacity(Integer capacity) {
        this.capacity = capacity;
    }
}
