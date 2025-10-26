package com.clan.ropa.repository;

import java.util.Optional;
import com.clan.ropa.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Optional<Usuario> findByUsername(String username);

    Optional<Usuario> findByVerificationToken(String token);
}