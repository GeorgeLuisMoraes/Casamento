/**
 * Sistema de Login - Casamento Maria & João
 * Aplicação de conceitos de IHC com foco em usabilidade e experiência do usuário
 */

// ==========================================
// CONFIGURAÇÕES E DADOS SIMULADOS
// ==========================================

const CONFIG = {
    // Usuários válidos para simulação (em um sistema real, isso estaria no backend)
    validUsers: [
        { email: 'convidado@casamento.com', password: 'Amor2026!', name: 'Convidado Especial' },
        { email: 'familia@casamento.com', password: 'Familia123', name: 'Família Silva' },
        { email: 'amigo@casamento.com', password: 'Amigo2026', name: 'Amigo Querido' },
        { email: 'teste@teste.com', password: 'Teste123!', name: 'Usuário Teste' }
    ],
    // Data do casamento para countdown
    weddingDate: new Date('2026-03-15T16:00:00'),
    // Tempo de delay para simular processamento (ms)
    loginDelay: 1500,
    // Tempo para toast desaparecer (ms)
    toastDuration: 4000
};

// ==========================================
// ELEMENTOS DO DOM
// ==========================================

const elements = {
    // Formulário principal
    loginForm: document.getElementById('loginForm'),
    emailInput: document.getElementById('email'),
    passwordInput: document.getElementById('password'),
    emailGroup: document.getElementById('emailGroup'),
    passwordGroup: document.getElementById('passwordGroup'),
    emailError: document.getElementById('emailError'),
    passwordError: document.getElementById('passwordError'),
    togglePassword: document.getElementById('togglePassword'),
    loginBtn: document.getElementById('loginBtn'),
    rememberMe: document.getElementById('rememberMe'),
    
    // Password strength
    passwordStrength: document.getElementById('passwordStrength'),
    strengthFill: document.getElementById('strengthFill'),
    strengthText: document.getElementById('strengthText'),
    
    // Links e botões
    forgotPassword: document.getElementById('forgotPassword'),
    guestBtn: document.getElementById('guestBtn'),
    registerLink: document.getElementById('registerLink'),
    
    // Dicas de segurança
    securityTips: document.getElementById('securityTips'),
    
    // Modais
    successModal: document.getElementById('successModal'),
    errorModal: document.getElementById('errorModal'),
    registerModal: document.getElementById('registerModal'),
    forgotModal: document.getElementById('forgotModal'),
    
    // Botões de fechar modais
    closeSuccessModal: document.getElementById('closeSuccessModal'),
    closeErrorModal: document.getElementById('closeErrorModal'),
    closeRegisterModal: document.getElementById('closeRegisterModal'),
    closeForgotModal: document.getElementById('closeForgotModal'),
    
    // Elementos do modal de sucesso
    userGreeting: document.getElementById('userGreeting'),
    confettiContainer: document.getElementById('confettiContainer'),
    countdownTimer: document.getElementById('countdownTimer'),
    
    // Elementos de erro
    errorModalMessage: document.getElementById('errorModalMessage'),
    
    // Formulários secundários
    registerForm: document.getElementById('registerForm'),
    forgotForm: document.getElementById('forgotForm'),
    
    // Containers
    heartsContainer: document.getElementById('heartsContainer'),
    toastContainer: document.getElementById('toastContainer')
};

// ==========================================
// UTILIDADES
// ==========================================

/**
 * Valida formato de e-mail usando regex
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Avalia força da senha
 * Retorna: 'weak', 'medium', 'strong'
 */
function getPasswordStrength(password) {
    let score = 0;
    
    if (password.length >= 6) score++;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;
    
    if (score <= 2) return 'weak';
    if (score <= 4) return 'medium';
    return 'strong';
}

/**
 * Exibe uma notificação toast
 */
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '<i class="fa-solid fa-check" aria-hidden="true"></i>',
        error: '<i class="fa-solid fa-xmark" aria-hidden="true"></i>',
        info: '<i class="fa-solid fa-lightbulb" aria-hidden="true"></i>'
    };
    
    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <span class="toast-message">${message}</span>
    `;
    
    elements.toastContainer.appendChild(toast);
    
    // Remove após duração
    setTimeout(() => {
        toast.classList.add('hiding');
        setTimeout(() => toast.remove(), 300);
    }, CONFIG.toastDuration);
}

/**
 * Cria efeito de confetti
 */
function createConfetti() {
    const colors = ['#d4a574', '#e8b4b8', '#d4af37', '#8b5a5a', '#f5e6d3'];
    const shapes = ['fa-star', 'fa-circle', 'fa-square', 'fa-heart', 'fa-gem'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        confetti.innerHTML = `<i class="fa-solid ${shape}" aria-hidden="true"></i>`;
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.color = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.fontSize = (Math.random() * 15 + 10) + 'px';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        elements.confettiContainer.appendChild(confetti);
    }
    
    // Limpa confetti após animação
    setTimeout(() => {
        elements.confettiContainer.innerHTML = '';
    }, 5000);
}

/**
 * Cria corações flutuantes no fundo
 */
function createFloatingHearts() {
    const hearts = ['fa-heart'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = `<i class="fa-solid ${hearts[0]}" aria-hidden="true"></i>`;
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
        heart.style.fontSize = (Math.random() * 15 + 10) + 'px';
        
        elements.heartsContainer.appendChild(heart);
        
        // Remove após animação
        setTimeout(() => heart.remove(), 10000);
    }, 2000);
}

/**
 * Atualiza countdown para o casamento
 */
function updateCountdown() {
    const now = new Date();
    const diff = CONFIG.weddingDate - now;
    
    if (diff <= 0) {
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '0';
        document.getElementById('minutes').textContent = '0';
        return;
    }
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
}

// ==========================================
// VALIDAÇÃO DE CAMPOS
// ==========================================

/**
 * Valida o campo de e-mail
 */
function validateEmail() {
    const email = elements.emailInput.value.trim();
    
    elements.emailGroup.classList.remove('error', 'success');
    
    if (!email) {
        elements.emailGroup.classList.add('error');
        elements.emailError.textContent = 'Por favor, insira seu e-mail';
        return false;
    }
    
    if (!isValidEmail(email)) {
        elements.emailGroup.classList.add('error');
        elements.emailError.textContent = 'Por favor, insira um e-mail válido';
        return false;
    }
    
    elements.emailGroup.classList.add('success');
    return true;
}

/**
 * Valida o campo de senha
 */
function validatePassword() {
    const password = elements.passwordInput.value;
    
    elements.passwordGroup.classList.remove('error', 'success');
    
    if (!password) {
        elements.passwordGroup.classList.add('error');
        elements.passwordError.textContent = 'Por favor, insira sua senha';
        return false;
    }
    
    if (password.length < 6) {
        elements.passwordGroup.classList.add('error');
        elements.passwordError.textContent = 'A senha deve ter pelo menos 6 caracteres';
        return false;
    }
    
    elements.passwordGroup.classList.add('success');
    return true;
}

/**
 * Atualiza indicador de força da senha
 */
function updatePasswordStrength() {
    const password = elements.passwordInput.value;
    
    if (!password) {
        elements.passwordStrength.classList.remove('visible');
        return;
    }
    
    elements.passwordStrength.classList.add('visible');
    
    const strength = getPasswordStrength(password);
    
    elements.strengthFill.className = 'strength-fill ' + strength;
    elements.strengthText.className = 'strength-text ' + strength;
    
    const strengthTexts = {
        weak: `<i class="fa-solid fa-circle" style="color: var(--error)"></i> Senha fraca`,
        medium: `<i class="fa-solid fa-circle" style="color: var(--warning)"></i> Senha média`,
        strong: `<i class="fa-solid fa-circle" style="color: var(--success)"></i> Senha forte`
    };

    elements.strengthText.innerHTML = strengthTexts[strength];
}

// ==========================================
// AUTENTICAÇÃO
// ==========================================

/**
 * Verifica credenciais do usuário
 */
function authenticateUser(email, password) {
    const user = CONFIG.validUsers.find(u => 
        u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    return user || null;
}

/**
 * Processa o login
 */
async function processLogin(event) {
    event.preventDefault();
    
    // Valida campos
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    
    if (!isEmailValid || !isPasswordValid) {
        showToast('Por favor, corrija os erros antes de continuar', 'error');
        return;
    }
    
    // Mostra loading
    elements.loginBtn.classList.add('loading');
    elements.loginBtn.disabled = true;
    
    // Simula delay de processamento
    await new Promise(resolve => setTimeout(resolve, CONFIG.loginDelay));
    
    // Verifica credenciais
    const email = elements.emailInput.value.trim();
    const password = elements.passwordInput.value;
    const user = authenticateUser(email, password);
    
    // Remove loading
    elements.loginBtn.classList.remove('loading');
    elements.loginBtn.disabled = false;
    
    if (user) {
        // Login bem-sucedido
        handleLoginSuccess(user);
    } else {
        // Login falhou
        handleLoginError();
    }
}

/**
 * Trata login bem-sucedido
 */
function handleLoginSuccess(user) {
    // Salva preferências se "lembrar de mim" estiver marcado
    if (elements.rememberMe.checked) {
        localStorage.setItem('rememberedEmail', user.email);
    } else {
        localStorage.removeItem('rememberedEmail');
    }
    
    // Atualiza saudação
    elements.userGreeting.innerHTML = `Olá, ${user.name}! <i class="fa-solid fa-heart" aria-hidden="true"></i>`;
    
    // Atualiza countdown
    updateCountdown();
    
    // Cria confetti
    createConfetti();
    
    // Mostra modal de sucesso
    elements.successModal.classList.add('active');
    
    // Mostra toast
    showToast(`Bem-vindo(a), ${user.name}!`, 'success');
    
    // Limpa formulário
    elements.loginForm.reset();
    elements.emailGroup.classList.remove('success');
    elements.passwordGroup.classList.remove('success');
    elements.passwordStrength.classList.remove('visible');
}

/**
 * Trata erro de login
 */
function handleLoginError() {
    // Mostra modal de erro
    elements.errorModalMessage.textContent = 'E-mail ou senha incorretos. Verifique seus dados e tente novamente.';
    elements.errorModal.classList.add('active');
    
    // Marca campos como erro
    elements.emailGroup.classList.add('error');
    elements.passwordGroup.classList.add('error');
    elements.emailError.textContent = 'Verifique o e-mail';
    elements.passwordError.textContent = 'Verifique a senha';
    
    // Mostra toast
    showToast('Credenciais inválidas. Tente novamente.', 'error');
    
    // Mostra dicas de segurança
    elements.securityTips.classList.add('visible');
}

/**
 * Login como convidado
 */
function guestLogin() {
    elements.userGreeting.innerHTML = 'Olá, Convidado! <i class="fa-solid fa-heart" aria-hidden="true"></i>';
    updateCountdown();
    createConfetti();
    elements.successModal.classList.add('active');
    showToast('Bem-vindo(a), Convidado!', 'success');
}

// ==========================================
// FORMULÁRIOS SECUNDÁRIOS
// ==========================================

/**
 * Processa cadastro
 */
function processRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validações
    if (!name || !email || !password || !confirmPassword) {
        showToast('Por favor, preencha todos os campos', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showToast('Por favor, insira um e-mail válido', 'error');
        return;
    }
    
    if (password.length < 6) {
        showToast('A senha deve ter pelo menos 6 caracteres', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showToast('As senhas não coincidem', 'error');
        return;
    }
    
    // Simula cadastro
    CONFIG.validUsers.push({ email, password, name });
    
    // Fecha modal e mostra sucesso
    elements.registerModal.classList.remove('active');
    showToast('Cadastro realizado com sucesso! Faça login para continuar.', 'success');
    
    // Preenche e-mail no formulário de login
    elements.emailInput.value = email;
    elements.emailInput.focus();
    
    // Limpa formulário de cadastro
    elements.registerForm.reset();
}

/**
 * Processa recuperação de senha
 */
function processForgotPassword(event) {
    event.preventDefault();
    
    const email = document.getElementById('forgotEmail').value.trim();
    
    if (!email || !isValidEmail(email)) {
        showToast('Por favor, insira um e-mail válido', 'error');
        return;
    }
    
    // Simula envio
    elements.forgotModal.classList.remove('active');
    showToast('Se o e-mail existir em nossa base, você receberá instruções em breve!', 'info');
    
    // Limpa formulário
    elements.forgotForm.reset();
}

// ==========================================
// EVENT LISTENERS
// ==========================================

function initEventListeners() {
    // Formulário de login
    elements.loginForm.addEventListener('submit', processLogin);
    
    // Validação em tempo real
    elements.emailInput.addEventListener('blur', validateEmail);
    elements.emailInput.addEventListener('input', () => {
        if (elements.emailGroup.classList.contains('error')) {
            validateEmail();
        }
    });
    
    elements.passwordInput.addEventListener('blur', validatePassword);
    elements.passwordInput.addEventListener('input', () => {
        updatePasswordStrength();
        if (elements.passwordGroup.classList.contains('error')) {
            validatePassword();
        }
    });
    
    // Focus nos inputs
    elements.emailInput.addEventListener('focus', () => {
        elements.emailGroup.classList.add('focused');
    });
    elements.emailInput.addEventListener('blur', () => {
        elements.emailGroup.classList.remove('focused');
    });
    
    elements.passwordInput.addEventListener('focus', () => {
        elements.passwordGroup.classList.add('focused');
        elements.securityTips.classList.add('visible');
    });
    elements.passwordInput.addEventListener('blur', () => {
        elements.passwordGroup.classList.remove('focused');
    });
    
    // Toggle mostrar/ocultar senha
    elements.togglePassword.addEventListener('click', () => {
        const type = elements.passwordInput.type === 'password' ? 'text' : 'password';
        elements.passwordInput.type = type;
        elements.togglePassword.querySelector('.eye-icon').innerHTML = 
            type === 'password' ? '<i class="fa-solid fa-eye" aria-hidden="true"></i>' : '<i class="fa-solid fa-eye-slash" aria-hidden="true"></i>';
    });
    
    // Botão de convidado
    elements.guestBtn.addEventListener('click', guestLogin);
    
    // Links de modais
    elements.forgotPassword.addEventListener('click', (e) => {
        e.preventDefault();
        elements.forgotModal.classList.add('active');
    });
    
    elements.registerLink.addEventListener('click', (e) => {
        e.preventDefault();
        elements.registerModal.classList.add('active');
    });
    
    // Fechar modais
    elements.closeSuccessModal.addEventListener('click', () => {
        elements.successModal.classList.remove('active');
    });
    
    elements.closeErrorModal.addEventListener('click', () => {
        elements.errorModal.classList.remove('active');
    });
    
    elements.closeRegisterModal.addEventListener('click', () => {
        elements.registerModal.classList.remove('active');
    });
    
    elements.closeForgotModal.addEventListener('click', () => {
        elements.forgotModal.classList.remove('active');
    });
    
    // Fechar modal ao clicar fora
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
    
    // Tecla ESC fecha modais
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => {
                modal.classList.remove('active');
            });
        }
    });
    
    // Formulários secundários
    elements.registerForm.addEventListener('submit', processRegister);
    elements.forgotForm.addEventListener('submit', processForgotPassword);
}

// ==========================================
// INICIALIZAÇÃO
// ==========================================

function init() {
    // Inicializa event listeners
    initEventListeners();
    
    // Cria corações flutuantes
    createFloatingHearts();
    
    // Carrega e-mail salvo
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        elements.emailInput.value = rememberedEmail;
        elements.rememberMe.checked = true;
    }
    
    // Atualiza countdown periodicamente
    setInterval(updateCountdown, 60000);
    
    // Mostra dica inicial após delay
    setTimeout(() => {
        showToast('Dica: Use convidado@casamento.com e Amor2026! para testar', 'info');
    }, 2000);
    
    console.log('Sistema de Login - Casamento Maria & João');
    console.log('Usuários de teste:');
    CONFIG.validUsers.forEach(user => {
        console.log(`   Email: ${user.email} | Senha: ${user.password}`);
    });
}

// Inicia quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', init);
