package com.clan.ropa.service;

import com.clan.ropa.model.Producto;
import com.clan.ropa.model.VarianteProducto;
import com.clan.ropa.repository.ProductoRepository;
import com.clan.ropa.repository.VarianteProductoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductoService {

    @Autowired
    private ProductoRepository productoRepository;

    @Autowired
    private VarianteProductoRepository varianteRepository;


    public Producto guardarProducto(Producto producto) {
        return productoRepository.save(producto);
    }

    public List<Producto> obtenerTodosLosProductos(Optional<Long> categoriaId) {
        if (categoriaId.isPresent()) {
            return productoRepository.findByCategoriaId(categoriaId.get());
        }
        return productoRepository.findAll();
    }

    public List<Producto> obtenerProductosPorCategoria(String nombreCategoria) {
        if (nombreCategoria == null) return productoRepository.findAll();
        String normalizado = nombreCategoria.trim();
        if (normalizado.isEmpty()) return productoRepository.findAll();
        return productoRepository.findByCategoriaNombreIgnoreCase(normalizado);
    }

    public Optional<Producto> obtenerProductoPorId(Long id) {
        return productoRepository.findById(id);
    }

    public void eliminarProducto(Long id) {
        productoRepository.deleteById(id);
    }

    public VarianteProducto addVarianteToProducto(Long productoId, VarianteProducto variante) {
        Producto producto = productoRepository.findById(productoId)
            .orElseThrow(() -> new RuntimeException("Producto madre no encontrado con id: " + productoId));

        variante.setProducto(producto);
        return varianteRepository.save(variante);
    }
}
