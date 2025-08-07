// Elementos do DOM
const openAdminBtn = document.getElementById('open-admin');
const adminModal = document.createElement('div');
adminModal.className = 'admin-modal';
adminModal.innerHTML = `
    <div class="modal-content">
        <span class="close-modal">&times;</span>
        <h2>Acesso do Comando</h2>
        <div class="form-group">
            <label for="admin-password">Código de Autenticação:</label>
            <input type="password" id="admin-password" placeholder="Digite o código de segurança">
        </div>
        <button id="login-admin">AUTENTICAR</button>
    </div>
`;

// Adiciona o modal ao corpo do documento
document.body.appendChild(adminModal);

// Função para abrir o modal
openAdminBtn.addEventListener('click', () => {
    adminModal.style.display = 'block';
});

// Fechar ao clicar no X
adminModal.querySelector('.close-modal').addEventListener('click', () => {
    adminModal.style.display = 'none';
});

// Fechar ao clicar fora do modal
window.addEventListener('click', (event) => {
    if (event.target === adminModal) {
        adminModal.style.display = 'none';
    }
});

// Autenticação (exemplo simplificado)
document.getElementById('login-admin')?.addEventListener('click', () => {
    const password = document.getElementById('admin-password').value;
    if(password === "senha123") { // Substitua por uma verificação segura
        adminModal.style.display = 'none';
        document.getElementById('main-page').style.display = 'none';
        document.getElementById('admin-area').style.display = 'block';
    } else {
        alert("Código de acesso incorreto!");
    }
});