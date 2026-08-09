package net.wiktorlazinski.grafiksilownia.controller;

import jakarta.validation.Valid;
import net.wiktorlazinski.grafiksilownia.models.FitnessClass;
import net.wiktorlazinski.grafiksilownia.service.FitnessClassService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/classes")
public class FitnessClassController {
    private final FitnessClassService fitnessClassService;

    public FitnessClassController(FitnessClassService fitnessClassService) {
        this.fitnessClassService = fitnessClassService;
    }

    // end point tworzący zajęcia (tylko admin)
    @PostMapping
    public FitnessClass createFitnessClass(@Valid @RequestBody FitnessClass newFitnessClass, @AuthenticationPrincipal UserDetails userDetails) {
        return fitnessClassService.createFitnessClass(newFitnessClass, userDetails);
    }

    //end point zwracający listę zajęć (z podziałem na rolę admin/inny użytkownik)
    @GetMapping
    public List<FitnessClass> getFitnessClasses(@AuthenticationPrincipal UserDetails userDetails) {
        return fitnessClassService.getAllFitnessClass(userDetails);
    }

    //end point do zwracana pojedyńczych zajęć
    @GetMapping("/{id}")
    public FitnessClass getFitnessClassById(@PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        return fitnessClassService.getFitnessClassById(id, userDetails);
    }

    // end point do deaktywacji zajęć (tylko admin)
    @DeleteMapping("/{id}")
    public void deleteFitnessClassById (@PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        fitnessClassService.deactiveFitnessClassById(id, userDetails);
    }

    // end point do aktualizacji zajęć (tylko admin)
    @PatchMapping("/{id}")
    public FitnessClass updateFitnessClass (@PathVariable Long id, @RequestBody FitnessClass newFitnessClass,  @AuthenticationPrincipal UserDetails userDetails) {
        return fitnessClassService.updateFitnessClass(id, newFitnessClass, userDetails);
    }
}
