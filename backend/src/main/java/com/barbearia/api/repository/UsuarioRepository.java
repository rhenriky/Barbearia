package com.barbearia.api.repository;

import com.barbearia.api.entity.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository para operações de banco de dados com usuários
 */
@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long>, JpaSpecificationExecutor<Usuario> {
    
    /**
     * Busca usuário por telefone (único no sistema)
     */
    Optional<Usuario> findByTelefone(String telefone);
    
    /**
     * Busca usuário por email
     */
    Optional<Usuario> findByEmail(String email);
    
    /**
     * Busca usuários por nome (contendo parte do nome)
     */
    List<Usuario> findByNomeContainingIgnoreCase(String nome);
    
    /**
     * Busca usuários por tipo
     */
    List<Usuario> findByTipo(Usuario.TipoUsuario tipo);
    
    /**
     * Busca apenas usuários ativos
     */
    List<Usuario> findByAtivoTrue();
    
    /**
     * Busca usuários por tipo e status ativo
     */
    List<Usuario> findByTipoAndAtivoTrue(Usuario.TipoUsuario tipo);
    
    /**
     * Verifica se existe usuário com telefone (para validação)
     */
    boolean existsByTelefone(String telefone);
    
    /**
     * Verifica se existe usuário com email (para validação)
     */
    boolean existsByEmail(String email);
    
    /**
     * Conta usuários por tipo
     */
    long countByTipo(Usuario.TipoUsuario tipo);
    
    /**
     * Conta usuários por tipo e status ativo
     */
    long countByTipoAndAtivoTrue(Usuario.TipoUsuario tipo);
    
    /**
     * Conta usuários ativos
     */
    long countByAtivoTrue();
    
    /**
     * Busca usuário por telefone e ativo (para login)
     */
    Optional<Usuario> findByTelefoneAndAtivoTrue(String telefone);
}
