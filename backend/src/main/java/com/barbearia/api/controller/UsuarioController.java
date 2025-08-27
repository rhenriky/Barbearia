package com.barbearia.api.controller;

import com.barbearia.api.entity.Usuario;
import com.barbearia.api.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * Controller REST para gerenciar usuários do sistema
 * API completa com todos os endpoints
 */
@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "*", maxAge = 3600)
public class UsuarioController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    // GET /api/usuarios - Lista todos os usuários
    @GetMapping
    public ResponseEntity<List<Usuario>> listarTodos() {
        try {
            List<Usuario> usuarios = usuarioRepository.findAll();
            return ResponseEntity.ok(usuarios);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // GET /api/usuarios/{id} - Busca usuário por ID
    @GetMapping("/{id}")
    public ResponseEntity<Usuario> buscarPorId(@PathVariable Long id) {
        try {
            Optional<Usuario> usuario = usuarioRepository.findById(id);
            return usuario.map(ResponseEntity::ok)
                          .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // GET /api/usuarios/telefone/{telefone} - Busca usuário por telefone
    @GetMapping("/telefone/{telefone}")
    public ResponseEntity<Usuario> buscarPorTelefone(@PathVariable String telefone) {
        try {
            Optional<Usuario> usuario = usuarioRepository.findByTelefone(telefone);
            return usuario.map(ResponseEntity::ok)
                          .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // GET /api/usuarios/tipo/{tipo} - Lista usuários por tipo
    @GetMapping("/tipo/{tipo}")
    public ResponseEntity<List<Usuario>> listarPorTipo(@PathVariable String tipo) {
        try {
            Usuario.TipoUsuario tipoEnum = Usuario.TipoUsuario.valueOf(tipo.toUpperCase());
            List<Usuario> usuarios = usuarioRepository.findByTipo(tipoEnum);
            return ResponseEntity.ok(usuarios);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // GET /api/usuarios/ativos - Lista usuários ativos
    @GetMapping("/ativos")
    public ResponseEntity<List<Usuario>> listarAtivos() {
        try {
            List<Usuario> usuarios = usuarioRepository.findByAtivoTrue();
            return ResponseEntity.ok(usuarios);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // GET /api/usuarios/count - Conta total de usuários
    @GetMapping("/count")
    public ResponseEntity<Long> contarUsuarios() {
        try {
            Long count = usuarioRepository.count();
            return ResponseEntity.ok(count);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // GET /api/usuarios/count/tipo/{tipo} - Conta usuários por tipo
    @GetMapping("/count/tipo/{tipo}")
    public ResponseEntity<Long> contarPorTipo(@PathVariable String tipo) {
        try {
            Usuario.TipoUsuario tipoEnum = Usuario.TipoUsuario.valueOf(tipo.toUpperCase());
            Long count = usuarioRepository.countByTipo(tipoEnum);
            return ResponseEntity.ok(count);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // POST /api/usuarios - Criar novo usuário
    @PostMapping
    public ResponseEntity<Usuario> criar(@RequestBody Usuario usuario) {
        try {
            if (usuarioRepository.findByTelefone(usuario.getTelefone()).isPresent()) {
                return ResponseEntity.badRequest().build();
            }
            
            usuario.setAtivo(true);
            usuario.setDataCadastro(LocalDateTime.now());
            Usuario novoUsuario = usuarioRepository.save(usuario);
            return ResponseEntity.status(HttpStatus.CREATED).body(novoUsuario);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // PUT /api/usuarios/{id} - Atualizar usuário
    @PutMapping("/{id}")
    public ResponseEntity<Usuario> atualizar(@PathVariable Long id, @RequestBody Usuario usuarioAtualizado) {
        try {
            return usuarioRepository.findById(id)
                .map(usuario -> {
                    Optional<Usuario> usuarioExistente = usuarioRepository.findByTelefone(usuarioAtualizado.getTelefone());
                    if (usuarioExistente.isPresent() && !usuarioExistente.get().getId().equals(id)) {
                        return ResponseEntity.badRequest().<Usuario>build();
                    }
                    
                    usuario.setNome(usuarioAtualizado.getNome());
                    usuario.setTelefone(usuarioAtualizado.getTelefone());
                    usuario.setEmail(usuarioAtualizado.getEmail());
                    usuario.setTipo(usuarioAtualizado.getTipo());
                    if (usuarioAtualizado.getAtivo() != null) {
                        usuario.setAtivo(usuarioAtualizado.getAtivo());
                    }
                    Usuario usuarioSalvo = usuarioRepository.save(usuario);
                    return ResponseEntity.ok(usuarioSalvo);
                })
                .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // DELETE /api/usuarios/{id} - Excluir usuário
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        try {
            if (usuarioRepository.existsById(id)) {
                usuarioRepository.deleteById(id);
                return ResponseEntity.noContent().build();
            }
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // PUT /api/usuarios/{id}/ativar - Ativar usuário
    @PutMapping("/{id}/ativar")
    public ResponseEntity<Usuario> ativar(@PathVariable Long id) {
        try {
            return usuarioRepository.findById(id)
                .map(usuario -> {
                    usuario.setAtivo(true);
                    Usuario usuarioSalvo = usuarioRepository.save(usuario);
                    return ResponseEntity.ok(usuarioSalvo);
                })
                .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // PUT /api/usuarios/{id}/desativar - Desativar usuário
    @PutMapping("/{id}/desativar")
    public ResponseEntity<Usuario> desativar(@PathVariable Long id) {
        try {
            return usuarioRepository.findById(id)
                .map(usuario -> {
                    usuario.setAtivo(false);
                    Usuario usuarioSalvo = usuarioRepository.save(usuario);
                    return ResponseEntity.ok(usuarioSalvo);
                })
                .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // POST /api/usuarios/login - Endpoint de login
    @PostMapping("/login")
    public ResponseEntity<Usuario> login(@RequestBody LoginRequest loginRequest) {
        try {
            Optional<Usuario> usuario = usuarioRepository.findByTelefoneAndAtivoTrue(loginRequest.getTelefone());
            return usuario.map(ResponseEntity::ok)
                         .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // Classe auxiliar para request de login
    public static class LoginRequest {
        private String telefone;

        public String getTelefone() { return telefone; }
        public void setTelefone(String telefone) { this.telefone = telefone; }
    }
}
