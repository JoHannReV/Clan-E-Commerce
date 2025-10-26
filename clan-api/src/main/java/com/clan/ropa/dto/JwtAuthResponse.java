package com.clan.ropa.dto;

import com.clan.ropa.model.Usuario;
import lombok.Data;

@Data
public class JwtAuthResponse {
    private String token;
    private Usuario usuario;

    public JwtAuthResponse(String token, Usuario usuario) {
        this.token = token;
        this.usuario = usuario;
    }
}