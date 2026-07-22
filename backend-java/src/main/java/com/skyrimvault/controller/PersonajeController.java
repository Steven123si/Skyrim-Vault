package com.skyrimvault.controller;

import com.skyrimvault.dto.ApiResponseDTO;
import com.skyrimvault.dto.PersonajeDTO;
import com.skyrimvault.service.PersonajeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/personajes")
@CrossOrigin(origins = "*")
public class PersonajeController {

    private final PersonajeService personajeService;

    public PersonajeController(PersonajeService personajeService) {
        this.personajeService = personajeService;
    }

    @GetMapping
    public ResponseEntity<ApiResponseDTO<List<PersonajeDTO>>> listarPersonajes() {
        List<PersonajeDTO> lista = personajeService.listarTodos();
        return ResponseEntity.ok(new ApiResponseDTO<>(true, "Fichas de personajes recuperadas del almacenamiento JSON", lista));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponseDTO<PersonajeDTO>> obtenerPersonaje(@PathVariable String id) {
        return personajeService.obtenerPorId(id)
                .map(dto -> ResponseEntity.ok(new ApiResponseDTO<>(true, "Ficha de personaje encontrada", dto)))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(new ApiResponseDTO<>(false, "No se encontró el personaje con ID: " + id, null)));
    }

    @PostMapping
    public ResponseEntity<ApiResponseDTO<PersonajeDTO>> crearPersonaje(@RequestBody PersonajeDTO dto) {
        try {
            PersonajeDTO guardado = personajeService.guardar(dto);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(new ApiResponseDTO<>(true, "Ficha de personaje guardada correctamente en ./storage/personajes/", guardado));
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponseDTO<>(false, "Error al guardar la ficha en el sistema de archivos: " + e.getMessage(), null));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponseDTO<PersonajeDTO>> actualizarPersonaje(@PathVariable String id, @RequestBody PersonajeDTO dto) {
        if (!personajeService.obtenerPorId(id).isPresent()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponseDTO<>(false, "No se puede actualizar. Personaje inexistente.", null));
        }
        try {
            dto.setId(id);
            PersonajeDTO actualizado = personajeService.guardar(dto);
            return ResponseEntity.ok(new ApiResponseDTO<>(true, "Ficha actualizada con éxito", actualizado));
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponseDTO<>(false, "Error al actualizar archivo JSON", null));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponseDTO<Void>> eliminarPersonaje(@PathVariable String id) {
        boolean eliminado = personajeService.eliminar(id);
        if (eliminado) {
            return ResponseEntity.ok(new ApiResponseDTO<>(true, "Ficha eliminada del almacenamiento", null));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponseDTO<>(false, "No se encontró el archivo del personaje a eliminar", null));
        }
    }
}
