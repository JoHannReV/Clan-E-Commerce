package com.clan.ropa.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;

@Data // <-- ¡ASEGÚRATE QUE ESTA LÍNEA ESTÉ AQUÍ!
@Entity
@Table(name = "pedido_items")
public class PedidoItem {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private int cantidad; 
    private BigDecimal precioUnitario;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pedido_id")
    @JsonIgnore
    
    private Pedido pedido;

    @ManyToOne
    @JoinColumn(name = "variante_id")
    private VarianteProducto variante;
}