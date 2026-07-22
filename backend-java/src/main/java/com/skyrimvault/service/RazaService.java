package com.skyrimvault.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.skyrimvault.model.Raza;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

@Service
public class RazaService {

    private final ObjectMapper objectMapper;
    private final String RAZAS_FILE_PATH = "razas.json";

    public RazaService(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public List<Raza> obtenerTodasLasRazas() {
        File file = new File(RAZAS_FILE_PATH);
        if (!file.exists()) {
            return Collections.emptyList();
        }
        try {
            return objectMapper.readValue(file, new TypeReference<List<Raza>>() {});
        } catch (IOException e) {
            e.printStackTrace();
            return Collections.emptyList();
        }
    }

    public Optional<Raza> obtenerRazaPorId(String id) {
        return obtenerTodasLasRazas().stream()
                .filter(raza -> raza.getId().equalsIgnoreCase(id))
                .findFirst();
    }
}
