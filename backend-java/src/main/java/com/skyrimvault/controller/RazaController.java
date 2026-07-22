package com.skyrimvault.controller;

import com.skyrimvault.dto.ApiResponseDTO;
import com.skyrimvault.model.Raza;
import com.skyrimvault.service.RazaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/razas")
@CrossOrigin(origins = "*")
public class RazaController {

    private final RazaService razaService;

    public RazaController(RazaService razaService) {
        this.razaService = razaService;
    }

    @GetMapping
    public ResponseEntity<ApiResponseDTO<List<Raza>>> obtenerRazas() {
        List<Raza> razas = razaService.obtenerTodasLasRazas();
        return ResponseEntity.ok(new ApiResponseDTO<>(true, "Razas de Skyrim recuperadas con éxito", razas));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponseDTO<Raza>> obtenerRazaPorId(@PathVariable String id) {
        return razaService.obtenerRazaPorId(id)
                .map(raza -> ResponseEntity.ok(new ApiResponseDTO<>(true, "Raza encontrada", raza)))
                .orElseGet(() -> ResponseEntity.status(404)
                        .body(new ApiResponseDTO<>(false, "Raza no encontrada con ID: " + id, null)));
    }
}
