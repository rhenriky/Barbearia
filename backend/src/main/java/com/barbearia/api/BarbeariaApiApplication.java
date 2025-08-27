package com.barbearia.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.info.Contact;

/**
 * Classe principal da API do Sistema de Barbearia
 */
@SpringBootApplication
@OpenAPIDefinition(
    info = @Info(
        title = "Sistema de Barbearia API",
        version = "1.0.0",
        description = "API REST para gerenciamento completo de barbearia",
        contact = @Contact(
            name = "Sistema Barbearia",
            email = "contato@sistemabarbearia.com"
        )
    )
)
public class BarbeariaApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(BarbeariaApiApplication.class, args);
    }

}
