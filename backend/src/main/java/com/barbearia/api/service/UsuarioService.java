package com.barbearia.api.service;

import com.barbearia.api.dto.UsuarioDTO;
import com.barbearia.api.entity.Usuario;
import com.barbearia.api.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Serviço para gerenciar operações relacionadas a usuários
 */
@Service
@Transactional
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    /**
     * Buscar todos os usuários com paginação
     */
    public Page<UsuarioDTO> buscarTodos(Pageable pageable) {
        Page<Usuario> usuarios = usuarioRepository.findAll(pageable);
        return usuarios.map(UsuarioDTO::new);
    }

    /**
     * Buscar todos os usuários ativos
     */
    public List<UsuarioDTO> buscarTodosAtivos() {
        List<Usuario> usuarios = usuarioRepository.findByAtivoTrue();
        return usuarios.stream()
                .map(UsuarioDTO::new)
                .collect(Collectors.toList());
    }

    /**
     * Buscar usuário por ID
     */
    public Optional<UsuarioDTO> buscarPorId(Long id) {
        return usuarioRepository.findById(id)
                .map(UsuarioDTO::new);
    }

    /**
     * Buscar usuário por telefone
     */
    public Optional<UsuarioDTO> buscarPorTelefone(String telefone) {
        return usuarioRepository.findByTelefone(telefone)
                .map(UsuarioDTO::new);
    }

    /**
     * Buscar usuários por tipo
     */
    public List<UsuarioDTO> buscarPorTipo(Usuario.TipoUsuario tipo) {
        List<Usuario> usuarios = usuarioRepository.findByTipo(tipo);
        return usuarios.stream()
                .map(UsuarioDTO::new)
                .collect(Collectors.toList());
    }

    /**
     * Salvar novo usuário
     */
    public UsuarioDTO salvar(UsuarioDTO usuarioDTO) {
        // Verificar se já existe usuário com o mesmo telefone
        if (usuarioRepository.findByTelefone(usuarioDTO.getTelefone()).isPresent()) {
            throw new RuntimeException("Já existe um usuário cadastrado com este telefone");
        }

        Usuario usuario = usuarioDTO.toEntity();
        usuario.setDataCadastro(LocalDateTime.now());
        usuario.setAtivo(true);
        
        Usuario usuarioSalvo = usuarioRepository.save(usuario);
        return new UsuarioDTO(usuarioSalvo);
    }

    /**
     * Atualizar usuário existente
     */
    public UsuarioDTO atualizar(Long id, UsuarioDTO usuarioDTO) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado com ID: " + id));

        // Verificar se o telefone não está sendo usado por outro usuário
        Optional<Usuario> usuarioExistente = usuarioRepository.findByTelefone(usuarioDTO.getTelefone());
        if (usuarioExistente.isPresent() && !usuarioExistente.get().getId().equals(id)) {
            throw new RuntimeException("Já existe outro usuário cadastrado com este telefone");
        }

        // Atualizar campos
        usuario.setNome(usuarioDTO.getNome());
        usuario.setTelefone(usuarioDTO.getTelefone());
        usuario.setEmail(usuarioDTO.getEmail());
        usuario.setTipo(usuarioDTO.getTipo());
        
        // Manter data de cadastro original
        if (usuarioDTO.getAtivo() != null) {
            usuario.setAtivo(usuarioDTO.getAtivo());
        }

        Usuario usuarioAtualizado = usuarioRepository.save(usuario);
        return new UsuarioDTO(usuarioAtualizado);
    }

    /**
     * Desativar usuário (soft delete)
     */
    public void desativar(Long id) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado com ID: " + id));
        
        usuario.setAtivo(false);
        usuarioRepository.save(usuario);
    }

    /**
     * Reativar usuário
     */
    public void reativar(Long id) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado com ID: " + id));
        
        usuario.setAtivo(true);
        usuarioRepository.save(usuario);
    }

    /**
     * Deletar usuário permanentemente
     */
    public void deletar(Long id) {
        if (!usuarioRepository.existsById(id)) {
            throw new RuntimeException("Usuário não encontrado com ID: " + id);
        }
        usuarioRepository.deleteById(id);
    }

    /**
     * Contar total de usuários
     */
    public Long contarTodos() {
        return usuarioRepository.count();
    }

    /**
     * Contar usuários por tipo
     */
    public Long contarPorTipo(Usuario.TipoUsuario tipo) {
        return usuarioRepository.countByTipo(tipo);
    }

    /**
     * Contar usuários ativos
     */
    public Long contarAtivos() {
        return usuarioRepository.countByAtivoTrue();
    }

    /**
     * Buscar usuários com filtros
     */
    public Page<UsuarioDTO> buscarComFiltros(String nome, String telefone, Usuario.TipoUsuario tipo, 
                                           Boolean ativo, Pageable pageable) {
        
        Specification<Usuario> spec = Specification.where(null);
        
        if (nome != null && !nome.trim().isEmpty()) {
            spec = spec.and((root, query, cb) -> 
                cb.like(cb.lower(root.get("nome")), "%" + nome.toLowerCase() + "%"));
        }
        
        if (telefone != null && !telefone.trim().isEmpty()) {
            spec = spec.and((root, query, cb) -> 
                cb.like(root.get("telefone"), "%" + telefone + "%"));
        }
        
        if (tipo != null) {
            spec = spec.and((root, query, cb) -> 
                cb.equal(root.get("tipo"), tipo));
        }
        
        if (ativo != null) {
            spec = spec.and((root, query, cb) -> 
                cb.equal(root.get("ativo"), ativo));
        }
        
        Page<Usuario> usuarios = usuarioRepository.findAll(spec, pageable);
        return usuarios.map(UsuarioDTO::new);
    }

    /**
     * Validar login de usuário
     */
    public Optional<UsuarioDTO> validarLogin(String telefone) {
        return usuarioRepository.findByTelefoneAndAtivoTrue(telefone)
                .map(UsuarioDTO::new);
    }

    /**
     * Buscar barbeiros ativos
     */
    public List<UsuarioDTO> buscarBarbeirosAtivos() {
        List<Usuario> barbeiros = usuarioRepository.findByTipoAndAtivoTrue(Usuario.TipoUsuario.BARBEIRO);
        return barbeiros.stream()
                .map(UsuarioDTO::new)
                .collect(Collectors.toList());
    }
}
