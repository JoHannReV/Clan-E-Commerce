package com.clan.ropa.controller;

import com.clan.ropa.model.Usuario;
import com.clan.ropa.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import java.security.Principal; // ¡Importante!

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(Principal principal, // Obtenemos el "nombre" del usuario desde el token
                                           @RequestBody Usuario updatedData) {
        
        if (principal == null) {
            return ResponseEntity.status(401).body("No autorizado.");
        }

        Usuario userToUpdate = usuarioRepository.findByUsername(principal.getName())
                .orElseThrow(() -> new UsernameNotFoundException("Usuario no encontrado"));

        userToUpdate.setNombreCompleto(updatedData.getNombreCompleto());
        userToUpdate.setEmail(updatedData.getEmail());
        userToUpdate.setDni(updatedData.getDni());
        userToUpdate.setDireccion(updatedData.getDireccion());
        userToUpdate.setDepartamento(updatedData.getDepartamento());
        userToUpdate.setProvincia(updatedData.getProvincia());
        userToUpdate.setDistrito(updatedData.getDistrito());

        Usuario savedUser = usuarioRepository.save(userToUpdate);
        savedUser.setPassword(null);

        return ResponseEntity.ok(savedUser);
    }
}