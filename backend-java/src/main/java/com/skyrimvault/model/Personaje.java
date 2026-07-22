package com.skyrimvault.model;

import java.time.LocalDateTime;
import java.util.Map;

public class Personaje {
    private String id;
    private String nombre;
    private String titulo;
    private String razaId;
    private String razaNombre;
    private int nivel;
    private String faccion;
    private String piedraGuardian;
    private String estiloJuego;
    
    private int salud;
    private int magia;
    private int aguante;

    private Map<String, Integer> habilidades;

    private String armaPrincipal;
    private String armaSecundaria;
    private String armadura;
    private String gritoFavorito;

    private String historiaLore;

    private String creadoEn;
    private String actualizadoEn;

    public Personaje() {}

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }
    public String getRazaId() { return razaId; }
    public void setRazaId(String razaId) { this.razaId = razaId; }
    public String getRazaNombre() { return razaNombre; }
    public void setRazaNombre(String razaNombre) { this.razaNombre = razaNombre; }
    public int getNivel() { return nivel; }
    public void setNivel(int nivel) { this.nivel = nivel; }
    public String getFaccion() { return faccion; }
    public void setFaccion(String faccion) { this.faccion = faccion; }
    public String getPiedraGuardian() { return piedraGuardian; }
    public void setPiedraGuardian(String piedraGuardian) { this.piedraGuardian = piedraGuardian; }
    public String getEstiloJuego() { return estiloJuego; }
    public void setEstiloJuego(String estiloJuego) { this.estiloJuego = estiloJuego; }
    public int getSalud() { return salud; }
    public void setSalud(int salud) { this.salud = salud; }
    public int getMagia() { return magia; }
    public void setMagia(int magia) { this.magia = magia; }
    public int getAguante() { return aguante; }
    public void setAguante(int aguante) { this.aguante = aguante; }
    public Map<String, Integer> getHabilidades() { return habilidades; }
    public void setHabilidades(Map<String, Integer> habilidades) { this.habilidades = habilidades; }
    public String getArmaPrincipal() { return armaPrincipal; }
    public void setArmaPrincipal(String armaPrincipal) { this.armaPrincipal = armaPrincipal; }
    public String getArmaSecundaria() { return armaSecundaria; }
    public void setArmaSecundaria(String armaSecundaria) { this.armaSecundaria = armaSecundaria; }
    public String getArmadura() { return armadura; }
    public void setArmadura(String armadura) { this.armadura = armadura; }
    public String getGritoFavorito() { return gritoFavorito; }
    public void setGritoFavorito(String gritoFavorito) { this.gritoFavorito = gritoFavorito; }
    public String getHistoriaLore() { return historiaLore; }
    public void setHistoriaLore(String historiaLore) { this.historiaLore = historiaLore; }
    public String getCreadoEn() { return creadoEn; }
    public void setCreadoEn(String creadoEn) { this.creadoEn = creadoEn; }
    public String getActualizadoEn() { return actualizadoEn; }
    public void setActualizadoEn(String actualizadoEn) { this.actualizadoEn = actualizadoEn; }
}
