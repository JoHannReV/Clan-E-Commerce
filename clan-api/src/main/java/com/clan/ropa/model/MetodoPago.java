package com.clan.ropa.model;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "metodos_pago")
public class MetodoPago {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String tipoTarjeta;
    private String ultimosCuatro;
    private String fechaExpiracion;
    private String nombreTitular;

    @ManyToOne(fetch = FetchType.LAZY) 
    @JoinColumn(name = "usuario_id")
    @JsonIgnore
    private Usuario usuario;
}