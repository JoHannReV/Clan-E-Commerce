package com.clan.ropa.controller;

import com.clan.ropa.model.Producto;
import com.clan.ropa.model.VarianteProducto;
import com.clan.ropa.service.ProductoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    @Autowired
    private ProductoService productoService;


    @PostMapping
    public Producto crearProducto(@RequestBody Producto producto) {
        return productoService.guardarProducto(producto);
    }

    @GetMapping
    public List<Producto> obtenerTodosLosProductos(@RequestParam Optional<Long> categoriaId) {
        return productoService.obtenerTodosLosProductos(categoriaId);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Producto> obtenerProductoPorId(@PathVariable Long id) {
        return productoService.obtenerProductoPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Producto> actualizarProducto(@PathVariable Long id, @RequestBody Producto productoDetalles) {
        return productoService.obtenerProductoPorId(id)
                .map(productoExistente -> {
                    productoExistente.setNombre(productoDetalles.getNombre());
                    productoExistente.setDescripcion(productoDetalles.getDescripcion());
                    productoExistente.setCodigo(productoDetalles.getCodigo());
                    productoExistente.setDiseno(productoDetalles.getDiseno());
                    productoExistente.setCategoria(productoDetalles.getCategoria());
                    Producto productoActualizado = productoService.guardarProducto(productoExistente);
                    return ResponseEntity.ok(productoActualizado);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarProducto(@PathVariable Long id) {
        return productoService.obtenerProductoPorId(id)
                .map(producto -> {
                    productoService.eliminarProducto(id);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }


    @PostMapping("/{productoId}/variantes")
    public ResponseEntity<VarianteProducto> addVariante(@PathVariable Long productoId,
                                                       @RequestBody VarianteProducto variante) {
        VarianteProducto nuevaVariante = productoService.addVarianteToProducto(productoId, variante);
        return ResponseEntity.ok(nuevaVariante);
    }

    @GetMapping("/categoria/{nombre}")
    public ResponseEntity<List<Producto>> obtenerPorNombreCategoria(@PathVariable String nombre) {
        List<Producto> productos = productoService.obtenerProductosPorCategoria(nombre);
        return ResponseEntity.ok(productos); 
    }
}
