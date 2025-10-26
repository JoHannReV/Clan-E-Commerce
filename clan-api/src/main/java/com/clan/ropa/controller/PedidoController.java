package com.clan.ropa.controller;

import com.clan.ropa.model.Pedido;
import com.clan.ropa.model.Usuario;
import com.clan.ropa.service.PedidoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
// Importa clases de seguridad (ejemplo)
import org.springframework.security.core.annotation.AuthenticationPrincipal; 
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pedidos")
@CrossOrigin(origins = "http://localhost:5173")
public class PedidoController {

    @Autowired
    private PedidoService pedidoService;

    @PostMapping
    public ResponseEntity<Pedido> crearPedido(@RequestBody Pedido pedido, 
                                            @AuthenticationPrincipal Usuario usuario) { 
        if (usuario == null) {
            return ResponseEntity.status(401).build(); 
        }
        Pedido nuevoPedido = pedidoService.crearPedido(pedido, usuario);
        return ResponseEntity.ok(nuevoPedido);
    }

    @GetMapping
    public ResponseEntity<List<Pedido>> obtenerPedidosUsuario(@AuthenticationPrincipal Usuario usuario) {
        if (usuario == null) {
            return ResponseEntity.status(401).build();
        }
        List<Pedido> pedidos = pedidoService.obtenerPedidosPorUsuario(usuario.getId());
        return ResponseEntity.ok(pedidos);
    }
}