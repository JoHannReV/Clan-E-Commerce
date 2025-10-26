package com.clan.ropa.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value; // Importa @Value
import org.springframework.mail.MailException; // Importa MailException
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Value("${spring.mail.username}") 
    private String fromEmail;

    public void sendVerificationEmail(String to, String token) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail); // <-- ¡AQUÍ ESTÁ LA LÍNEA CLAVE!
            message.setTo(to);
            message.setSubject("¡Confirma tu cuenta en CLAN!");
            message.setText("¡Bienvenido a CLAN! Para activar tu cuenta, por favor haz clic en el siguiente enlace: \n\n"
                            + "http://localhost:5173/verify?token=" + token); // <-- CORREGIDO: Apunta al frontend
            mailSender.send(message);
            System.out.println("Correo de verificación enviado a: " + to); // Log para confirmar envío
        } catch (MailException e) {
            System.err.println("Error al enviar correo de verificación a " + to + ": " + e.getMessage());
        }
    }
}