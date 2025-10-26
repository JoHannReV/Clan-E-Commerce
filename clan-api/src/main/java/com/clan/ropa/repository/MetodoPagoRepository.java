package com.clan.ropa.repository;

import com.clan.ropa.model.MetodoPago;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MetodoPagoRepository extends JpaRepository<MetodoPago, Long> {
    List<MetodoPago> findByUsuarioId(Long usuarioId); // Para buscar métodos por usuario
}