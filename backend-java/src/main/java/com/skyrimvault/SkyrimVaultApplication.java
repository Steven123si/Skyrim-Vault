package com.skyrimvault;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class SkyrimVaultApplication {

    public static void main(String[] args) {
        SpringApplication.run(SkyrimVaultApplication.class, args);
        System.out.println("==================================================");
        System.out.println(" Skyrim Vault Backend - Spring Boot 3 Inicializado ");
        System.out.println(" Leyendo 'razas.json' y persisitio en './storage/personajes/'");
        System.out.println("==================================================");
    }
}
