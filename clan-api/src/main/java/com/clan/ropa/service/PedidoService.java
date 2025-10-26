package com.clan.ropa.service;

import com.clan.ropa.model.Pedido;
import com.clan.ropa.model.PedidoItem;
import com.clan.ropa.model.Usuario;
import com.clan.ropa.model.VarianteProducto; // Importa VarianteProducto
import com.clan.ropa.repository.PedidoRepository;
import com.clan.ropa.repository.VarianteProductoRepository; // Usa el nuevo repositorio
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class PedidoService {

    @Autowired
    private PedidoRepository pedidoRepository;
    
    @Autowired
    private VarianteProductoRepository varianteRepository; 

    @Transactional
    public Pedido crearPedido(Pedido pedido, Usuario usuario) {
        pedido.setUsuario(usuario);
        pedido.setFechaPedido(LocalDateTime.now());
        pedido.setEstado("Pendiente");

        for (PedidoItem item : pedido.getItems()) {
            
            Long varianteId = item.getVariante().getId(); 
            
            VarianteProducto variante = varianteRepository.findById(varianteId)
                    .orElseThrow(() -> new RuntimeException("Variante de producto no encontrada: " + varianteId));

            if (variante.getStock() < item.getCantidad()) {
                throw new RuntimeException("Stock insuficiente para " + variante.getId() + ". Stock disponible: " + variante.getStock());
            }

            variante.setStock(variante.getStock() - item.getCantidad());
            varianteRepository.save(variante); 

            item.setVariante(variante); 
            item.setPedido(pedido);
        }
        
        return pedidoRepository.save(pedido);
    }

    public List<Pedido> obtenerPedidosPorUsuario(Long usuarioId) {
        return pedidoRepository.findByUsuarioIdOrderByFechaPedidoDesc(usuarioId);
    }
}