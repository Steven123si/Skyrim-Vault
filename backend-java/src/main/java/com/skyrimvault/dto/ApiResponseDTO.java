package com.skyrimvault.dto;

import java.time.LocalDateTime;

public class ApiResponseDTO<T> {
    private boolean exito;
    private String mensaje;
    private T datos;
    private String timestamp;

    public ApiResponseDTO() {
        this.timestamp = LocalDateTime.now().toString();
    }

    public ApiResponseDTO(boolean exito, String mensaje, T datos) {
        this.exito = exito;
        this.mensaje = mensaje;
        this.datos = datos;
        this.timestamp = LocalDateTime.now().toString();
    }

    public boolean isExito() { return exito; }
    public void setExito(boolean exito) { this.exito = exito; }
    public String getMensaje() { return mensaje; }
    public void setMensaje(String mensaje) { this.mensaje = mensaje; }
    public T getDatos() { return datos; }
    public void setDatos(T datos) { this.datos = datos; }
    public String getTimestamp() { return timestamp; }
    public void setTimestamp(String timestamp) { this.timestamp = timestamp; }
}
