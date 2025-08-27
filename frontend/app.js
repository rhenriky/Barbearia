// Configuração da API
const API_BASE_URL = 'http://localhost:8080/api';

// Dados de demonstração expandidos
const demoDados = {
    usuarios: [
        { id: 1, nome: 'João Silva', telefone: '11999999999', email: 'joao@email.com', tipo: 'CLIENTE', ativo: true },
        { id: 2, nome: 'Carlos Santos', telefone: '11888888888', email: 'carlos@barbershop.com', tipo: 'BARBEIRO', ativo: true },
        { id: 3, nome: 'Admin Master', telefone: '11777777777', email: 'admin@barbershop.com', tipo: 'ADMINISTRADOR', ativo: true },
        { id: 4, nome: 'Maria Oliveira', telefone: '11666666666', email: 'maria@email.com', tipo: 'CLIENTE', ativo: true },
        { id: 5, nome: 'Roberto Lima', telefone: '11555555555', email: 'roberto@barbershop.com', tipo: 'BARBEIRO', ativo: true },
        { id: 6, nome: 'Ana Costa', telefone: '11444444444', email: 'ana@email.com', tipo: 'CLIENTE', ativo: false }
    ],
    servicos: [
        { id: 1, nome: 'Corte Masculino', descricao: 'Corte tradicional masculino', preco: 25.00, duracao: 30, ativo: true },
        { id: 2, nome: 'Barba Completa', descricao: 'Corte e modelagem de barba', preco: 15.00, duracao: 20, ativo: true },
        { id: 3, nome: 'Corte + Barba', descricao: 'Combo completo corte e barba', preco: 35.00, duracao: 45, ativo: true },
        { id: 4, nome: 'Bigode', descricao: 'Aparar e modelar bigode', preco: 10.00, duracao: 15, ativo: true },
        { id: 5, nome: 'Sobrancelha', descricao: 'Design de sobrancelha masculina', preco: 12.00, duracao: 15, ativo: true }
    ],
    reservas: [
        { id: 1, dataHora: '2025-08-24 09:00', cliente: 'João Silva', barbeiro: 'Carlos Santos', servico: 'Corte + Barba', status: 'CONFIRMADA' },
        { id: 2, dataHora: '2025-08-24 10:00', cliente: 'Maria Oliveira', barbeiro: 'Roberto Lima', servico: 'Corte Masculino', status: 'AGENDADA' },
        { id: 3, dataHora: '2025-08-24 11:30', cliente: 'Pedro Costa', barbeiro: 'Carlos Santos', servico: 'Barba Completa', status: 'EM_ANDAMENTO' },
        { id: 4, dataHora: '2025-08-24 14:00', cliente: 'Lucas Andrade', barbeiro: 'Roberto Lima', servico: 'Corte + Barba', status: 'AGENDADA' },
        { id: 5, dataHora: '2025-08-24 15:30', cliente: 'Fernando Souza', barbeiro: 'Carlos Santos', servico: 'Corte Masculino', status: 'AGENDADA' }
    ],
    financeiro: [
        { data: '2025-08-24', tipo: 'RECEITA', descricao: 'Corte João Silva', categoria: 'Serviços', valor: 35.00 },
        { data: '2025-08-24', tipo: 'RECEITA', descricao: 'Barba Pedro Costa', categoria: 'Serviços', valor: 15.00 },
        { data: '2025-08-24', tipo: 'DESPESA', descricao: 'Material de corte profissional', categoria: 'MATERIAL', valor: -75.00 },
        { data: '2025-08-23', tipo: 'RECEITA', descricao: 'Corte + Barba completo', categoria: 'Serviços', valor: 35.00 },
        { data: '2025-08-23', tipo: 'DESPESA', descricao: 'Aluguel da loja', categoria: 'FIXO', valor: -800.00 },
        { data: '2025-08-22', tipo: 'RECEITA', descricao: 'Múltiplos serviços', categoria: 'Serviços', valor: 150.00 }
    ]
};

// Estado global da aplicação
let currentUser = null;
let currentSection = 'dashboard';

// Inicialização da aplicação
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Sistema de Barbearia carregado!');
    initializeApp();
});

// Inicializar aplicação
async function initializeApp() {
    try {
        // Carregar dashboard por padrão
        await loadDashboard();
        
        // Atualizar dados a cada 30 segundos
        setInterval(loadDashboard, 30000);
        
    } catch (error) {
        console.error('❌ Erro ao inicializar:', error);
        showAlert('Erro ao carregar sistema', 'danger');
    }
}

// Gerenciamento de seções
function showSection(sectionName) {
    // Ocultar todas as seções
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.add('d-none');
    });
    
    // Remover active de todos os nav-links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Mostrar seção selecionada
    const targetSection = document.getElementById(`${sectionName}-section`);
    if (targetSection) {
        targetSection.classList.remove('d-none');
        currentSection = sectionName;
        
        // Adicionar active ao nav-link correspondente
        event.target.classList.add('active');
        
        // Carregar dados da seção
        loadSectionData(sectionName);
    }
}

// Carregar dados da seção
async function loadSectionData(section) {
    switch (section) {
        case 'dashboard':
            await loadDashboard();
            break;
        case 'usuarios':
            await loadUsuarios();
            break;
        case 'servicos':
            await loadServicos();
            break;
        case 'reservas':
            await loadReservas();
            break;
        case 'financeiro':
            await loadFinanceiro();
            break;
    }
}

// Dashboard
async function loadDashboard() {
    try {
        console.log('📊 Carregando dashboard...');
        
        // Usar dados de demonstração
        const stats = {
            totalClientes: demoDados.usuarios.filter(u => u.tipo === 'CLIENTE').length,
            reservasHoje: demoDados.reservas.filter(r => r.dataHora.includes('2025-08-24')).length,
            receitaMes: demoDados.financeiro.filter(f => f.tipo === 'RECEITA').reduce((sum, f) => sum + f.valor, 0),
            servicosAtivos: demoDados.servicos.filter(s => s.ativo).length
        };
        
        // Atualizar cards de estatísticas
        document.getElementById('total-clientes').textContent = stats.totalClientes.toString();
        document.getElementById('reservas-hoje').textContent = stats.reservasHoje.toString();
        document.getElementById('receita-mes').textContent = `R$ ${stats.receitaMes.toFixed(2).replace('.', ',')}`;
        document.getElementById('servicos-ativos').textContent = stats.servicosAtivos.toString();
        
        // Carregar agenda do dia
        await loadAgendaDia();
        
    } catch (error) {
        console.error('❌ Erro ao carregar dashboard:', error);
        showAlert('Erro ao carregar dashboard', 'danger');
    }
}

async function loadAgendaDia() {
    const tableBody = document.querySelector('#agenda-table tbody');
    
    try {
        // Usar reservas de demonstração do dia atual
        const reservasHoje = demoDados.reservas.filter(r => r.dataHora.includes('2025-08-24'));
        
        if (reservasHoje.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center text-muted">
                        <i class="fas fa-calendar-times me-2"></i>
                        Nenhuma reserva para hoje
                    </td>
                </tr>
            `;
            return;
        }
        
        tableBody.innerHTML = reservasHoje.map(reserva => {
            const statusClass = getStatusClass(reserva.status);
            const statusText = getStatusText(reserva.status);
            const horario = reserva.dataHora.split(' ')[1];
            
            return `
                <tr>
                    <td><strong>${horario}</strong></td>
                    <td>${reserva.cliente}</td>
                    <td>${reserva.barbeiro}</td>
                    <td>${reserva.servico}</td>
                    <td><span class="badge ${statusClass}">${statusText}</span></td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary me-1" onclick="editarReserva(${reserva.id})" title="Editar">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-success me-1" onclick="confirmarReserva(${reserva.id})" title="Confirmar">
                            <i class="fas fa-check"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="cancelarReserva(${reserva.id})" title="Cancelar">
                            <i class="fas fa-times"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
        
    } catch (error) {
        console.error('❌ Erro ao carregar agenda:', error);
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-danger">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    Erro ao carregar agenda
                </td>
            </tr>
        `;
    }
}

// Usuários
async function loadUsuarios() {
    const tableBody = document.querySelector('#usuarios-table tbody');
    
    try {
        // Simular dados dos usuários
        const usuarios = [
            {
                id: 1,
                nome: 'Administrador',
                telefone: '(11) 99999-9999',
                email: 'admin@barbearia.com',
                tipo: 'ADMINISTRADOR',
                ativo: true
            },
            {
                id: 2,
                nome: 'Carlos Silva',
                telefone: '(11) 98888-8888',
                email: 'carlos@barbearia.com',
                tipo: 'BARBEIRO',
                ativo: true
            },
            {
                id: 3,
                nome: 'João Santos',
                telefone: '(11) 97777-7777',
                email: 'joao@email.com',
                tipo: 'CLIENTE',
                ativo: true
            }
        ];
        
        tableBody.innerHTML = '';
        
        usuarios.forEach(usuario => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${usuario.id}</td>
                <td>${usuario.nome}</td>
                <td>${usuario.telefone}</td>
                <td>${usuario.email || 'N/A'}</td>
                <td><span class="badge bg-secondary">${usuario.tipo}</span></td>
                <td><span class="status-badge ${usuario.ativo ? 'status-ativo' : 'status-inativo'}">${usuario.ativo ? 'Ativo' : 'Inativo'}</span></td>
                <td>
                    <div class="btn-group btn-group-sm">
                        <button class="btn btn-outline-primary" onclick="editUser(${usuario.id})" title="Editar">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-outline-${usuario.ativo ? 'warning' : 'success'}" onclick="toggleUserStatus(${usuario.id})" title="${usuario.ativo ? 'Desativar' : 'Ativar'}">
                            <i class="fas fa-${usuario.ativo ? 'times' : 'check'}"></i>
                        </button>
                        <button class="btn btn-outline-danger" onclick="deleteUser(${usuario.id})" title="Excluir">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            `;
            tableBody.appendChild(row);
        });
        
    } catch (error) {
        console.error('❌ Erro ao carregar usuários:', error);
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    Erro ao carregar usuários
                </td>
            </tr>
        `;
    }
}

// Serviços
async function loadServicos() {
    const tableBody = document.querySelector('#servicos-table tbody');
    
    try {
        // Simular dados dos serviços
        const servicos = [
            {
                id: 1,
                nome: 'Corte Masculino',
                descricao: 'Corte tradicional masculino',
                preco: 25.00,
                duracao: 30,
                ativo: true
            },
            {
                id: 2,
                nome: 'Barba',
                descricao: 'Aparar e modelar barba',
                preco: 15.00,
                duracao: 20,
                ativo: true
            },
            {
                id: 3,
                nome: 'Corte + Barba',
                descricao: 'Pacote completo',
                preco: 35.00,
                duracao: 45,
                ativo: true
            }
        ];
        
        tableBody.innerHTML = '';
        
        servicos.forEach(servico => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${servico.id}</td>
                <td>${servico.nome}</td>
                <td>${servico.descricao}</td>
                <td>R$ ${servico.preco.toFixed(2)}</td>
                <td>${servico.duracao} min</td>
                <td><span class="status-badge ${servico.ativo ? 'status-ativo' : 'status-inativo'}">${servico.ativo ? 'Ativo' : 'Inativo'}</span></td>
                <td>
                    <div class="btn-group btn-group-sm">
                        <button class="btn btn-outline-primary" onclick="editService(${servico.id})" title="Editar">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-outline-${servico.ativo ? 'warning' : 'success'}" onclick="toggleServiceStatus(${servico.id})" title="${servico.ativo ? 'Desativar' : 'Ativar'}">
                            <i class="fas fa-${servico.ativo ? 'times' : 'check'}"></i>
                        </button>
                        <button class="btn btn-outline-danger" onclick="deleteService(${servico.id})" title="Excluir">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            `;
            tableBody.appendChild(row);
        });
        
    } catch (error) {
        console.error('❌ Erro ao carregar serviços:', error);
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    Erro ao carregar serviços
                </td>
            </tr>
        `;
    }
}

// Reservas
async function loadReservas() {
    const tableBody = document.querySelector('#reservas-table tbody');
    
    try {
        // Simular dados das reservas
        const reservas = [
            {
                id: 1,
                dataHora: '2024-08-24 08:30',
                cliente: 'João Silva',
                barbeiro: 'Carlos',
                servico: 'Corte + Barba',
                status: 'CONFIRMADA'
            },
            {
                id: 2,
                dataHora: '2024-08-24 09:00',
                cliente: 'Pedro Santos',
                barbeiro: 'João',
                servico: 'Corte Masculino',
                status: 'AGENDADA'
            },
            {
                id: 3,
                dataHora: '2024-08-24 10:30',
                cliente: 'Lucas Costa',
                barbeiro: 'Carlos',
                servico: 'Barba',
                status: 'EM_ANDAMENTO'
            }
        ];
        
        tableBody.innerHTML = '';
        
        reservas.forEach(reserva => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${reserva.id}</td>
                <td>${formatDateTime(reserva.dataHora)}</td>
                <td>${reserva.cliente}</td>
                <td>${reserva.barbeiro}</td>
                <td>${reserva.servico}</td>
                <td><span class="status-badge ${getStatusClass(reserva.status)}">${getStatusLabel(reserva.status)}</span></td>
                <td>
                    <div class="btn-group btn-group-sm">
                        <button class="btn btn-outline-primary" onclick="editReservation(${reserva.id})" title="Editar">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-outline-success" onclick="updateReservationStatus(${reserva.id}, 'CONFIRMADA')" title="Confirmar">
                            <i class="fas fa-check"></i>
                        </button>
                        <button class="btn btn-outline-danger" onclick="cancelReservation(${reserva.id})" title="Cancelar">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                </td>
            `;
            tableBody.appendChild(row);
        });
        
    } catch (error) {
        console.error('❌ Erro ao carregar reservas:', error);
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    Erro ao carregar reservas
                </td>
            </tr>
        `;
    }
}

// Financeiro
async function loadFinanceiro() {
    try {
        // Carregar resumo financeiro
        const resumo = {
            receitas: 4250.00,
            despesas: 1800.00,
            saldo: 2450.00
        };
        
        document.getElementById('total-receitas').textContent = `R$ ${resumo.receitas.toFixed(2)}`;
        document.getElementById('total-despesas').textContent = `R$ ${resumo.despesas.toFixed(2)}`;
        document.getElementById('saldo-total').textContent = `R$ ${resumo.saldo.toFixed(2)}`;
        
        // Definir cor do saldo
        const saldoElement = document.getElementById('saldo-total');
        saldoElement.className = resumo.saldo >= 0 ? 'text-success' : 'text-danger';
        
        // Carregar transações
        const tableBody = document.querySelector('#financeiro-table tbody');
        
        const transacoes = [
            {
                data: '2024-08-24',
                tipo: 'RECEITA',
                descricao: 'Serviço: Corte + Barba',
                categoria: 'Serviços',
                valor: 35.00
            },
            {
                data: '2024-08-24',
                tipo: 'RECEITA',
                descricao: 'Serviço: Corte Masculino',
                categoria: 'Serviços',
                valor: 25.00
            },
            {
                data: '2024-08-23',
                tipo: 'DESPESA',
                descricao: 'Produtos para cabelo',
                categoria: 'Material',
                valor: 200.00
            }
        ];
        
        tableBody.innerHTML = '';
        
        transacoes.forEach((transacao, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${formatDate(transacao.data)}</td>
                <td>
                    <span class="badge ${transacao.tipo === 'RECEITA' ? 'bg-success' : 'bg-danger'}">
                        <i class="fas fa-${transacao.tipo === 'RECEITA' ? 'arrow-up' : 'arrow-down'} me-1"></i>
                        ${transacao.tipo}
                    </span>
                </td>
                <td>${transacao.descricao}</td>
                <td>${transacao.categoria}</td>
                <td class="${transacao.tipo === 'RECEITA' ? 'text-success' : 'text-danger'}">
                    ${transacao.tipo === 'RECEITA' ? '+' : '-'} R$ ${transacao.valor.toFixed(2)}
                </td>
                <td>
                    <div class="btn-group btn-group-sm">
                        <button class="btn btn-outline-primary" onclick="editTransaction(${index})" title="Editar">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-outline-danger" onclick="deleteTransaction(${index})" title="Excluir">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            `;
            tableBody.appendChild(row);
        });
        
    } catch (error) {
        console.error('❌ Erro ao carregar financeiro:', error);
        showAlert('Erro ao carregar dados financeiros', 'danger');
    }
}

// Funções utilitárias
function getStatusClass(status) {
    switch(status) {
        case 'AGENDADA': return 'bg-primary';
        case 'CONFIRMADA': return 'bg-success';
        case 'EM_ANDAMENTO': return 'bg-warning text-dark';
        case 'CONCLUIDA': return 'bg-info';
        case 'CANCELADA': return 'bg-danger';
        default: return 'bg-secondary';
    }
}

function getStatusText(status) {
    switch(status) {
        case 'AGENDADA': return 'Agendada';
        case 'CONFIRMADA': return 'Confirmada';
        case 'EM_ANDAMENTO': return 'Em Andamento';
        case 'CONCLUIDA': return 'Concluída';
        case 'CANCELADA': return 'Cancelada';
        default: return status;
    }
}

function formatDateTime(dateTime) {
    if (typeof dateTime === 'string') {
        const [date, time] = dateTime.split(' ');
        const [year, month, day] = date.split('-');
        return `${day}/${month}/${year} ${time}`;
    }
    return dateTime;
}

function formatDate(date) {
    if (typeof date === 'string') {
        const [year, month, day] = date.split('-');
        return `${day}/${month}/${year}`;
    }
    return date;
}

function showAlert(message, type = 'info', duration = 5000) {
    // Criar alerta
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    // Remover automaticamente
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, duration);
}

// Mock API para demonstração
async function mockApiCall(endpoint, delay = 1000) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                totalClientes: 45,
                reservasHoje: 8,
                receitaMes: '4.250,00',
                servicosAtivos: 12
            });
        }, delay);
    });
}

// Funções de ação (para implementar)
function showUserModal() {
    showAlert('Funcionalidade em desenvolvimento: Cadastrar Usuário', 'info');
}

function showServiceModal() {
    showAlert('Funcionalidade em desenvolvimento: Cadastrar Serviço', 'info');
}

function showReservationModal() {
    showAlert('Funcionalidade em desenvolvimento: Nova Reserva', 'info');
}

function showTransactionModal(type) {
    showAlert(`Funcionalidade em desenvolvimento: ${type === 'RECEITA' ? 'Nova Receita' : 'Nova Despesa'}`, 'info');
}

function updateReservationStatus(id, status) {
    showAlert(`Status da reserva ${id} atualizado para: ${getStatusLabel(status)}`, 'success');
    // Recarregar dados
    setTimeout(() => {
        if (currentSection === 'dashboard') {
            loadAgendaDia();
        } else {
            loadReservas();
        }
    }, 1000);
}

function editarReserva(id) {
    showAlert(`Editando reserva ${id}`, 'info');
}

function confirmarReserva(id) {
    if (confirm('Confirmar esta reserva?')) {
        showAlert(`Reserva ${id} confirmada!`, 'success');
    }
}

function cancelarReserva(id) {
    if (confirm('Cancelar esta reserva?')) {
        showAlert(`Reserva ${id} cancelada!`, 'warning');
    }
}

function editUser(id) {
    showAlert(`Editando usuário ID: ${id}`, 'info');
}

function toggleUserStatus(id) {
    showAlert(`Status do usuário ${id} alterado`, 'success');
    setTimeout(() => loadUsuarios(), 1000);
}

function deleteUser(id) {
    if (confirm('Tem certeza que deseja excluir este usuário?')) {
        showAlert(`Usuário ${id} excluído`, 'success');
        setTimeout(() => loadUsuarios(), 1000);
    }
}

function editService(id) {
    showAlert(`Editando serviço ID: ${id}`, 'info');
}

function toggleServiceStatus(id) {
    showAlert(`Status do serviço ${id} alterado`, 'success');
    setTimeout(() => loadServicos(), 1000);
}

function deleteService(id) {
    if (confirm('Tem certeza que deseja excluir este serviço?')) {
        showAlert(`Serviço ${id} excluído`, 'success');
        setTimeout(() => loadServicos(), 1000);
    }
}

function editReservation(id) {
    showAlert(`Editando reserva ID: ${id}`, 'info');
}

function cancelReservation(id) {
    if (confirm('Tem certeza que deseja cancelar esta reserva?')) {
        showAlert(`Reserva ${id} cancelada`, 'warning');
        setTimeout(() => loadReservas(), 1000);
    }
}

function editTransaction(id) {
    showAlert(`Editando transação ID: ${id}`, 'info');
}

function deleteTransaction(id) {
    if (confirm('Tem certeza que deseja excluir esta transação?')) {
        showAlert(`Transação ${id} excluída`, 'success');
        setTimeout(() => loadFinanceiro(), 1000);
    }
}

// Log de inicialização
console.log(`
🎯 Sistema de Barbearia - Frontend
📅 ${new Date().toLocaleDateString('pt-BR')}
🌐 Versão Web 1.0.0
💻 Pronto para uso!
`);
