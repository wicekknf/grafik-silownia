package net.wiktorlazinski.grafiksilownia.models;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.ZonedDateTime;

@Entity
public class FitnessClass {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank(message = "Nazwa zajęć jest wymagana")
    private String nameClass;
    @Min(value = 20, message ="Czas zajęć musi być większy nić 20 minut" )
    private int durationInMinutes;

    //maksymalna ilość uczestników
    private int maxParticipants;

    @NotNull(message = "Czas rozpoczęcia zajęć nie może być pusty")
    private ZonedDateTime startTime;
    @ManyToOne
    private Member trainer;
    @ManyToOne FitnessRoom fitnessRoom;
    @NotNull boolean isActiveClass;

    public FitnessClass() {
    }

    public FitnessClass(String nameClass, int durationInMinutes, int maxParticipants, ZonedDateTime startTime, Member trainer, FitnessRoom fitnessRoom, boolean isActiveClass) {
        this.nameClass = nameClass;
        this.durationInMinutes = durationInMinutes;
        this.maxParticipants = maxParticipants;
        this.startTime = startTime;
        this.trainer = trainer;
        this.fitnessRoom = fitnessRoom;
        this.isActiveClass = isActiveClass;
    }

    public Long getId() {
        return id;
    }

    public String getNameClass() {
        return nameClass;
    }

    public void setNameClass(String nameClass) {
        this.nameClass = nameClass;
    }

    public int getDurationInMinutes() {
        return durationInMinutes;
    }

    public void setDurationInMinutes(int durationInMinutes) {
        this.durationInMinutes = durationInMinutes;
    }

    public int getMaxParticipants() {
        return maxParticipants;
    }

    public void setMaxParticipants(int maxParticipants) {
        this.maxParticipants = maxParticipants;
    }


    public ZonedDateTime getStartTime() {
        return startTime;
    }

    public void setStartTime(ZonedDateTime startTime) {
        this.startTime = startTime;
    }

    public Member getTrainer() {
        return trainer;
    }

    public void setTrainer(Member trainer) {
        this.trainer = trainer;
    }

    public FitnessRoom getFitnessRoom() {
        return fitnessRoom;
    }

    public void setFitnessRoom(FitnessRoom fitnessRoom) {
        this.fitnessRoom = fitnessRoom;
    }

    public boolean isActiveClass() {
        return isActiveClass;
    }

    public void setActiveClass(boolean activeClass) {
        isActiveClass = activeClass;
    }
}
