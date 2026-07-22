package com.skyrimvault.model;

import java.util.Map;
import java.util.List;

public class Raza {
    private String id;
    private String nombre;
    private String nombreIngles;
    private String origen;
    private String descripcion;
    private String historia;
    private PoderRacial poderRacial;
    private PasivaRacial pasiva;
    private String hechizoInicial;
    private Map<String, Integer> bonificaciones;
    private AtributosBase atributosBase;
    private List<String> estiloSugerido;

    public Raza() {}

    public static class PoderRacial {
        private String nombre;
        private String efecto;
        private String recarga;

        public PoderRacial() {}
        public PoderRacial(String nombre, String efecto, String recarga) {
            this.nombre = nombre;
            this.efecto = efecto;
            this.recarga = recarga;
        }

        public String getNombre() { return nombre; }
        public void setNombre(String nombre) { this.nombre = nombre; }
        public String getEfecto() { return efecto; }
        public void setEfecto(String efecto) { this.efecto = efecto; }
        public String getRecarga() { return recarga; }
        public void setRecarga(String recarga) { this.recarga = recarga; }
    }

    public static class PasivaRacial {
        private String nombre;
        private String efecto;

        public PasivaRacial() {}
        public PasivaRacial(String nombre, String efecto) {
            this.nombre = nombre;
            this.efecto = efecto;
        }

        public String getNombre() { return nombre; }
        public void setNombre(String nombre) { this.nombre = nombre; }
        public String getEfecto() { return efecto; }
        public void setEfecto(String efecto) { this.efecto = efecto; }
    }

    public static class AtributosBase {
        private int salud;
        private int magia;
        private int aguante;

        public AtributosBase() {}
        public AtributosBase(int salud, int magia, int aguante) {
            this.salud = salud;
            this.magia = magia;
            this.aguante = aguante;
        }

        public int getSalud() { return salud; }
        public void setSalud(int salud) { this.salud = salud; }
        public int getMagia() { return magia; }
        public void setMagia(int magia) { this.magia = magia; }
        public int getAguante() { return aguante; }
        public void setAguante(int aguante) { this.aguante = aguante; }
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getNombreIngles() { return nombreIngles; }
    public void setNombreIngles(String nombreIngles) { this.nombreIngles = nombreIngles; }
    public String getOrigen() { return origen; }
    public void setOrigen(String origen) { this.origen = origen; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public String getHistoria() { return historia; }
    public void setHistoria(String historia) { this.historia = historia; }
    public PoderRacial getPoderRacial() { return poderRacial; }
    public void setPoderRacial(PoderRacial poderRacial) { this.poderRacial = poderRacial; }
    public PasivaRacial getPasiva() { return pasiva; }
    public void setPasiva(PasivaRacial pasiva) { this.pasiva = pasiva; }
    public String getHechizoInicial() { return hechizoInicial; }
    public void setHechizoInicial(String hechizoInicial) { this.hechizoInicial = hechizoInicial; }
    public Map<String, Integer> getBonificaciones() { return bonificaciones; }
    public void setBonificaciones(Map<String, Integer> bonificaciones) { this.bonificaciones = bonificaciones; }
    public AtributosBase getAtributosBase() { return atributosBase; }
    public void setAtributosBase(AtributosBase atributosBase) { this.atributosBase = atributosBase; }
    public List<String> getEstiloSugerido() { return estiloSugerido; }
    public void setEstiloSugerido(List<String> estiloSugerido) { this.estiloSugerido = estiloSugerido; }
}
