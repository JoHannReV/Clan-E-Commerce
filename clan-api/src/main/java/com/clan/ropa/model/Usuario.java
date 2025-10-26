package com.clan.ropa.model;

import jakarta.persistence.*;
import lombok.Data;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails; // ¡NUEVO IMPORT!

import com.fasterxml.jackson.annotation.JsonIgnore;

import java.util.Collection; // ¡NUEVO IMPORT!
import java.util.Collections; // ¡NUEVO IMPORT!
import java.util.List;

@Data
@Entity
@Table(name = "usuarios")
public class Usuario implements UserDetails { // ¡IMPLEMENTA USERDETAILS!

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String username;

    @Column(nullable = false, length = 255)
    private String password;

    @Column(nullable = false, unique = true, length = 100)
    private String email;

    private String nombreCompleto;
    private String dni;
    private String direccion;
    private String departamento;
    private String provincia;
    private String distrito;

    private String verificationToken;

    private boolean enabled = false;

   
    
    @OneToMany(mappedBy = "usuario", fetch = FetchType.LAZY)
    @JsonIgnore 
    private List<Pedido> pedidos;

    @OneToMany(mappedBy = "usuario", fetch = FetchType.LAZY)
    @JsonIgnore 
    private List<MetodoPago> metodosPago;
    

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return Collections.emptyList();
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }
    
    

    @Override
    public boolean isEnabled() {
        return this.enabled;
    }
}