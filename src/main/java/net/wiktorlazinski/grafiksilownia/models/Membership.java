package net.wiktorlazinski.grafiksilownia.models;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import net.wiktorlazinski.grafiksilownia.TypeOfMembership;

import java.time.LocalDate;

@Entity
public class Membership {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Enumerated(EnumType.STRING)
    private TypeOfMembership typeOfMembership;
    @NotNull(message = "Data ważności musi zostać podana")
    private LocalDate expirationDate;
    @ManyToOne
    private Member member;
    private boolean isActive = true;

    public Membership() {
    }

    public Membership(TypeOfMembership typeOfMembership, LocalDate expirationDate, Member member) {
        this.typeOfMembership = typeOfMembership;
        this.expirationDate = expirationDate;
        this.member = member;
    }

    public Long getId() {
        return id;
    }

    public TypeOfMembership getTypeOfMembership() {
        return typeOfMembership;
    }

    public void setTypeOfMembership(TypeOfMembership typeOfMembership) {
        this.typeOfMembership = typeOfMembership;
    }

    public LocalDate getExpirationDate() {
        return expirationDate;
    }

    public void setExpirationDate(LocalDate expirationDate) {
        this.expirationDate = expirationDate;
    }

    public Member getMember() {
        return member;
    }

    public void setMember(Member member) {
        this.member = member;
    }

    public boolean isActive() {
        return isActive;
    }

    public void setActive(boolean active) {
        isActive = active;
    }
}
