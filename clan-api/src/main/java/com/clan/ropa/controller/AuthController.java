package com.clan.ropa.controller;

import com.clan.ropa.config.JwtTokenProvider; // Importa el proveedor de JWT
import com.clan.ropa.dto.JwtAuthResponse; // Importa la respuesta con el token
import com.clan.ropa.dto.LoginRequest;
import com.clan.ropa.model.Usuario;
import com.clan.ropa.repository.UsuarioRepository;
import com.clan.ropa.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus; 
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager; // Importa AuthenticationManager
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken; // Importa Token
import org.springframework.security.core.Authentication; // Importa Authentication
import org.springframework.security.core.context.SecurityContextHolder; // Importa SecurityContextHolder
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private EmailService emailService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @PostMapping("/register")
    public ResponseEntity<?> registrarUsuario(@RequestBody Usuario usuario) {
        usuario.setPassword(passwordEncoder.encode(usuario.getPassword()));
        usuario.setVerificationToken(UUID.randomUUID().toString());
        usuario.setEnabled(false);
        
        Usuario usuarioGuardado = usuarioRepository.save(usuario);

        emailService.sendVerificationEmail(usuarioGuardado.getEmail(), usuarioGuardado.getVerificationToken());

        return ResponseEntity.ok("¡Registro exitoso! Por favor, revisa tu correo Electronico para activar tu cuenta. Revisa el Spam");
    }
    
    @PostMapping("/login")
    public ResponseEntity<?> iniciarSesion(@RequestBody LoginRequest loginRequest) {
        Optional<Usuario> usuarioOpt = usuarioRepository.findByUsername(loginRequest.getUsername());

        if (usuarioOpt.isEmpty() || !passwordEncoder.matches(loginRequest.getPassword(), usuarioOpt.get().getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Usuario o contraseña incorrectos.");
        }

        Usuario usuario = usuarioOpt.get();

        if (!usuario.isEnabled()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Tu cuenta no ha sido activada. Por favor, revisa tu correo electrónico.");
        }

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getUsername(),
                        loginRequest.getPassword()
                )
        );
        SecurityContextHolder.getContext().setAuthentication(authentication);

        String token = tokenProvider.generateToken(authentication);

        usuario.setPassword(null); 
        return ResponseEntity.ok(new JwtAuthResponse(token, usuario));
    }

    @GetMapping("/verify")
    public ResponseEntity<?> verificarCuenta(@RequestParam String token) {
        Optional<Usuario> usuarioOpt = usuarioRepository.findByVerificationToken(token);

        if (usuarioOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Token de verificación inválido o expirado.");
        }

        Usuario usuario = usuarioOpt.get();
        usuario.setEnabled(true);
        usuario.setVerificationToken(null);
        usuarioRepository.save(usuario);

        return ResponseEntity.ok("¡Cuenta activada exitosamente! Ya puedes iniciar sesión.");
    }
}