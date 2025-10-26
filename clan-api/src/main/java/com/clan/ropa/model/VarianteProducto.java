package com.clan.ropa.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;

@Data
@Entity
@Table(name = "variantes_producto")
public class VarianteProducto {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String talla;
    private String color;
    private int stock;
    private BigDecimal precio;
    private String imagenUrl;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "producto_id")
    @JsonIgnore 
    private Producto producto;
}