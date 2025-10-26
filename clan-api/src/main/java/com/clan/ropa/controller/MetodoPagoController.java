package com.clan.ropa.controller;

import com.clan.ropa.model.MetodoPago;
import com.clan.ropa.model.Usuario;
import com.clan.ropa.service.MetodoPagoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/metodos-pago")
@CrossOrigin(origins = "http://localhost:5173")
public class MetodoPagoController {

    @Autowired
    private MetodoPagoService metodoPagoService;

    @GetMapping
    public ResponseEntity<List<MetodoPago>> obtenerMetodos(@AuthenticationPrincipal Usuario usuario) {
        if (usuario == null) return ResponseEntity.status(401).build();
        List<MetodoPago> metodos = metodoPagoService.obtenerMetodosPorUsuario(usuario.getId());
        return ResponseEntity.ok(metodos);
    }

    @PostMapping
    public ResponseEntity<MetodoPago> guardarMetodo(@RequestBody MetodoPago metodoPago, 
                                                 @AuthenticationPrincipal Usuario usuario) {
        if (usuario == null) return ResponseEntity.status(401).build();
        MetodoPago nuevoMetodo = metodoPagoService.guardarMetodo(metodoPago, usuario);
        return ResponseEntity.ok(nuevoMetodo);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarMetodo(@PathVariable Long id, 
                                             @AuthenticationPrincipal Usuario usuario) {
        if (usuario == null) return ResponseEntity.status(401).build();
        metodoPagoService.eliminarMetodo(id);
        return ResponseEntity.ok().build();
    }
}