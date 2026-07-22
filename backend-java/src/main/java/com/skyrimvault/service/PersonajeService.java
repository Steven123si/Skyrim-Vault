package com.skyrimvault.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.skyrimvault.dto.PersonajeDTO;
import com.skyrimvault.model.Personaje;

import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.time.Instant;
import java.util.*;

@Service
public class PersonajeService {

    private final ObjectMapper objectMapper;
    private final RazaService razaService;
    private final String STORAGE_DIR = "./storage/personajes/";

    public PersonajeService(ObjectMapper objectMapper, RazaService razaService) {
        this.objectMapper = objectMapper;
        this.razaService = razaService;
        crearDirectorioStorageSiNoExiste();
    }

    private void crearDirectorioStorageSiNoExiste() {
        File folder = new File(STORAGE_DIR);
        if (!folder.exists()) {
            folder.mkdirs();
        }
    }

    public List<PersonajeDTO> listarTodos() {
        File folder = new File(STORAGE_DIR);
        File[] archivos = folder.listFiles((dir, name) -> name.endsWith(".json"));

        if (archivos == null) return Collections.emptyList();

        List<PersonajeDTO> personajes = new ArrayList<>();
        for (File archivo : archivos) {
            try {
                Personaje p = objectMapper.readValue(archivo, Personaje.class);
                personajes.add(mapearADTO(p));
            } catch (IOException e) {
                System.err.println("Error leyendo archivo de personaje: " + archivo.getName());
            }
        }
        
        // Ordenar por fecha de creación descendente
        personajes.sort((p1, p2) -> Objects.requireNonNullElse(p2.getCreadoEn(), "")
                .compareTo(Objects.requireNonNullElse(p1.getCreadoEn(), "")));

        return personajes;
    }

    public Optional<PersonajeDTO> obtenerPorId(String id) {
        File archivo = new File(STORAGE_DIR + id + ".json");
        if (!archivo.exists()) {
            return Optional.empty();
        }
        try {
            Personaje p = objectMapper.readValue(archivo, Personaje.class);
            return Optional.of(mapearADTO(p));
        } catch (IOException e) {
            return Optional.empty();
        }
    }

    public PersonajeDTO guardar(PersonajeDTO dto) throws IOException {
        String now = Instant.now().toString();
        
        if (dto.getId() == null || dto.getId().trim().isEmpty()) {
            dto.setId("personaje-" + UUID.randomUUID().toString().substring(0, 8));
            dto.setCreadoEn(now);
        }
        dto.setActualizadoEn(now);

        // Validar nombre de raza
        if (dto.getRazaId() != null) {
            razaService.obtenerRazaPorId(dto.getRazaId())
                    .ifPresent(raza -> dto.setRazaNombre(raza.getNombre()));
        }

        Personaje personaje = mapearAEntidad(dto);
        File archivo = new File(STORAGE_DIR + personaje.getId() + ".json");
        objectMapper.writerWithDefaultPrettyPrinter().writeValue(archivo, personaje);

        return mapearADTO(personaje);
    }

    public boolean eliminar(String id) {
        File archivo = new File(STORAGE_DIR + id + ".json");
        if (archivo.exists()) {
            return archivo.delete();
        }
        return false;
    }

    private PersonajeDTO mapearADTO(Personaje p) {
        PersonajeDTO dto = new PersonajeDTO();
        dto.setId(p.getId());
        dto.setNombre(p.getNombre());
        dto.setTitulo(p.getTitulo());
        dto.setRazaId(p.getRazaId());
        dto.setRazaNombre(p.getRazaNombre());
        dto.setNivel(p.getNivel());
        dto.setFaccion(p.getFaccion());
        dto.setPiedraGuardian(p.getPiedraGuardian());
        dto.setEstiloJuego(p.getEstiloJuego());
        dto.setSalud(p.getSalud());
        dto.setMagia(p.getMagia());
        dto.setAguante(p.getAguante());
        dto.setHabilidades(p.getHabilidades());
        dto.setArmaPrincipal(p.getArmaPrincipal());
        dto.setArmaSecundaria(p.getArmaSecundaria());
        dto.setArmadura(p.getArmadura());
        dto.setGritoFavorito(p.getGritoFavorito());
        dto.setHistoriaLore(p.getHistoriaLore());
        dto.setCreadoEn(p.getCreadoEn());
        dto.setActualizadoEn(p.getActualizadoEn());
        return dto;
    }

    private Personaje mapearAEntidad(PersonajeDTO dto) {
        Personaje p = new Personaje();
        p.setId(dto.getId());
        p.setNombre(dto.getNombre());
        p.setTitulo(dto.getTitulo());
        p.setRazaId(dto.getRazaId());
        p.setRazaNombre(dto.getRazaNombre());
        p.setNivel(dto.getNivel());
        p.setFaccion(dto.getFaccion());
        p.setPiedraGuardian(dto.getPiedraGuardian());
        p.setEstiloJuego(dto.getEstiloJuego());
        p.setSalud(dto.getSalud());
        p.setMagia(dto.getMagia());
        p.setAguante(dto.getAguante());
        p.setHabilidades(dto.getHabilidades());
        p.setArmaPrincipal(dto.getArmaPrincipal());
        p.setArmaSecundaria(dto.getArmaSecundaria());
        p.setArmadura(dto.getArmadura());
        p.setGritoFavorito(dto.getGritoFavorito());
        p.setHistoriaLore(dto.getHistoriaLore());
        p.setCreadoEn(dto.getCreadoEn());
        p.setActualizadoEn(dto.getActualizadoEn());
        return p;
    }
}
