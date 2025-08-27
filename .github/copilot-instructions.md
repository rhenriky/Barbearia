<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Instruções Customizadas para o Sistema de Barbearia

## Contexto do Projeto
Este é um sistema de gerenciamento de barbearia desenvolvido em Java com interface de linha de comando. O sistema gerencia usuários, serviços, reservas e controle financeiro.

## Padrões de Código

### Estrutura
- Use o padrão **MVC** separando models, services e interface
- Classes de modelo em `com.barbearia.model`
- Classes de serviço em `com.barbearia.service`
- Interface de usuário na classe principal `SistemaBarbearia`

### Convenções Java
- Use **PascalCase** para nomes de classes
- Use **camelCase** para métodos e variáveis
- Use **UPPER_SNAKE_CASE** para constantes
- Sempre adicione JavaDoc para classes e métodos públicos

### Tratamento de Dados
- Use `BigDecimal` para valores monetários (nunca `double` ou `float`)
- Use `LocalDateTime` para datas e horários
- Valide sempre entradas do usuário
- Lance `IllegalArgumentException` para parâmetros inválidos

### Padrões de UI
- Use emojis para melhorar a experiência visual
- Formate saídas com `System.out.printf` para alinhamento
- Use separadores visuais (`━`, `─`) para organização
- Sempre exiba mensagens de confirmação para operações críticas

## Regras de Negócio

### Usuários
- Tipos: CLIENTE, BARBEIRO, ADMINISTRADOR
- Telefone deve ser único no sistema
- Usuários podem ser desativados mas não excluídos

### Reservas
- Horário de funcionamento: 8h às 18h
- Intervalos de 30 minutos
- Não permitir agendamentos no passado
- Verificar conflitos de horário por barbeiro
- Status: AGENDADA → CONFIRMADA → EM_ANDAMENTO → CONCLUIDA

### Finanças
- Receitas são registradas automaticamente ao concluir serviço
- Categorizar gastos (Fixo, Material, Serviços, etc.)
- Calcular saldo total (receitas - despesas)

## Melhorias Sugeridas
- Sempre considere validação de dados
- Implemente tratamento de exceções robusto
- Use constantes para valores fixos (horários, intervalos)
- Considere implementar interfaces para futuras extensões
- Mantenha métodos pequenos e focados em uma responsabilidade
