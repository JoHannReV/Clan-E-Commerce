package com.clan.ropa.service;

import com.clan.ropa.model.MetodoPago;
import com.clan.ropa.model.Usuario;
import com.clan.ropa.repository.MetodoPagoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MetodoPagoService {

    @Autowired
    private MetodoPagoRepository metodoPagoRepository;

    public List<MetodoPago> obtenerMetodosPorUsuario(Long usuarioId) {
        return metodoPagoRepository.findByUsuarioId(usuarioId);
    }

    public MetodoPago guardarMetodo(MetodoPago metodoPago, Usuario usuario) {
        metodoPago.setUsuario(usuario);
        return metodoPagoRepository.save(metodoPago);
    }

    public void eliminarMetodo(Long id) {
        metodoPagoRepository.deleteById(id);
    }
}