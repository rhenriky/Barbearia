# 💈 Sistema de Barbearia - API REST

Sistema completo de gerenciamento de barbearia desenvolvido com **Spring Boot** e interface web.

## 🚀 Tecnologias

- **Backend**: Spring Boot 3.1.0 (Java 21)
- **Banco de Dados**: H2 Database (desenvolvimento)
- **Frontend**: HTML/CSS/JavaScript
- **Build**: Maven
- **API**: REST com 14 endpoints completos

## 🏗️ Arquitetura

### Backend (Spring Boot)
- **API REST** com controladores, serviços e repositórios
- **JPA/Hibernate** para persistência de dados
- **Spring Security** configurado para desenvolvimento
- **H2 Console** para administração do banco

## � Funcionalidades

- **Gestão de Usuários**: Cadastro de clientes, barbeiros e administradores
- **Controle de Serviços**: Gerenciamento de serviços oferecidos com preços
- **Sistema de Reservas**: Agendamento com validação de horários e conflitos
- **Controle Financeiro**: Registro de receitas e despesas com categorização
- **Dashboard**: Visão geral com estatísticas e agenda do dia
- **Relatórios**: Análise de desempenho e receitas
- 🕐 Verificação de horários disponíveis
- ✅ Confirmação de reservas
- ▶️ Controle de status (agendada, confirmada, em andamento, concluída)
- 📅 Agenda diária
- ❌ Cancelamento de reservas

### 💰 Controle Financeiro
- ➕ Registro de receitas e despesas
- 📊 Relatórios por categoria
- 💵 Resumo financeiro com saldo
- 📈 Estatísticas de gastos
- 🎯 Integração automática com serviços concluídos

### 📊 Relatórios
- 📈 Estatísticas gerais do sistema
- 👥 Relatório de usuários por tipo
- 📅 Relatório de reservas por status
- 💰 Relatório financeiro completo

## 🛠️ Tecnologias Utilizadas

- **Java 8+** - Linguagem principal
- **Scanner** - Interface de linha de comando
- **LocalDateTime/LocalDate** - Gerenciamento de datas
- **BigDecimal** - Precisão em cálculos financeiros
- **Collections Framework** - Estruturas de dados

## 🏗️ Estrutura do Projeto

```
src/main/java/com/barbearia/
├── model/              # Modelos de dados
│   ├── Usuario.java    # Entidade usuário
│   ├── Servico.java    # Entidade serviço
│   ├── Reserva.java    # Entidade reserva
│   └── Gasto.java      # Entidade gasto/receita
├── service/            # Lógica de negócio
│   ├── UsuarioService.java  # Gerenciamento de usuários
│   ├── ServicoService.java  # Gerenciamento de serviços
│   ├── ReservaService.java  # Gerenciamento de reservas
│   └── GastoService.java    # Gerenciamento financeiro
└── SistemaBarbearia.java    # Classe principal e interface
```

## 🚀 Como Executar

### Pré-requisitos
- Java 8 ou superior instalado
- IDE Java (VS Code, IntelliJ, Eclipse) ou terminal

### Compilação e Execução

1. **Via Terminal:**
   ```bash
   # Compilar
   javac -d bin -cp src src/main/java/com/barbearia/*.java src/main/java/com/barbearia/model/*.java src/main/java/com/barbearia/service/*.java
   
   # Executar
   java -cp bin com.barbearia.SistemaBarbearia
   ```

2. **Via VS Code:**
   - Abra o projeto no VS Code
   - Instale a extensão "Extension Pack for Java"
   - Execute `Ctrl+F5` ou clique em "Run" na classe `SistemaBarbearia`

## 📖 Como Usar

### Primeiro Acesso
O sistema já vem com dados básicos configurados:
- 👤 **Administrador:** admin@barbearia.com
- 💇 **Barbeiro:** João Silva
- ✂️ **Serviços:** Corte Masculino, Barba, Corte + Barba, etc.

### Fluxo Básico de Uso

1. **Cadastrar Clientes:**
   - Menu Usuários → Cadastrar Usuário
   - Tipo: Cliente

2. **Criar Reserva:**
   - Menu Reservas → Criar Reserva
   - Selecionar cliente, barbeiro, serviço e horário

3. **Gerenciar Atendimento:**
   - Confirmar reserva
   - Iniciar atendimento
   - Concluir atendimento (gera receita automaticamente)

4. **Controlar Finanças:**
   - Registrar despesas (aluguel, produtos, etc.)
   - Visualizar resumo financeiro
   - Acompanhar relatórios

## 💡 Funcionalidades Especiais

### 🕐 Sistema de Horários
- **Horário de funcionamento:** 8h às 18h
- **Intervalos:** 30 minutos
- **Verificação automática** de conflitos de horários
- **Duração personalizada** por serviço

### 💰 Controle Financeiro
- **Categorização** de receitas e despesas
- **Cálculo automático** de saldo
- **Receitas automáticas** quando serviço é concluído
- **Relatórios por período**

### 📊 Status de Reservas
- 📅 **Agendada** - Reserva criada
- ✅ **Confirmada** - Cliente confirmou presença
- ▶️ **Em Andamento** - Atendimento iniciado
- ✔️ **Concluída** - Serviço finalizado
- ❌ **Cancelada** - Reserva cancelada
- ⏰ **Não Compareceu** - Cliente faltou

## 🎯 Próximas Melhorias

- 💾 Persistência de dados em banco
- 🌐 Interface web
- 📱 Aplicativo mobile
- 📧 Notificações por email/SMS
- 📊 Dashboard com gráficos
- 🔐 Sistema de autenticação
- 💳 Integração com pagamentos

## 👨‍💻 Desenvolvedor

Sistema desenvolvido para gerenciamento completo de barbearias, com foco na simplicidade e eficiência.

---

**💈 Transformando o atendimento da sua barbearia!**
