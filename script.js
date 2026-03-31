/**
 * Dark/Light Mode Toggle
 * Gerencia a alternância entre temas escuro e claro com persistência em localStorage
 */

// Elementos do DOM
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Chave para armazenar a preferência no localStorage
const THEME_KEY = 'theme-preference';

/**
 * Inicializa o tema baseado na preferência armazenada ou preferência do sistema
 */
function initializeTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Determina qual tema usar: salvo > preferência do sistema > dark (padrão)
    const shouldUseLightMode = savedTheme === 'light' || (savedTheme === null && !prefersDark);
    
    setTheme(shouldUseLightMode ? 'light' : 'dark');
}

/**
 * Define o tema ativo
 * @param {string} theme - 'light' ou 'dark'
 */
function setTheme(theme) {
    if (theme === 'light') {
        htmlElement.classList.add('light-mode');
        localStorage.setItem(THEME_KEY, 'light');
        updateThemeIcon('light');
    } else {
        htmlElement.classList.remove('light-mode');
        localStorage.setItem(THEME_KEY, 'dark');
        updateThemeIcon('dark');
    }
}

/**
 * Atualiza o ícone do botão baseado no tema atual
 * @param {string} theme - tema atual('light' ou 'dark')
 */
function updateThemeIcon(theme) {
    const icon = document.querySelector('.theme-icon');
    if (theme === 'light') {
        icon.textContent = '☀️';
    } else {
        icon.textContent = '🌙';
    }
}

/**
 * Alterna entre temas claro e escuro
 */
function toggleTheme() {
    const isLightMode = htmlElement.classList.contains('light-mode');
    setTheme(isLightMode ? 'dark' : 'light');
}

// Event listeners
themeToggle.addEventListener('click', toggleTheme);

// Detecta mudanças na preferência do sistema (quando o usuário muda no SO)
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem(THEME_KEY)) {
        setTheme(e.matches ? 'dark' : 'light');
    }
});

// Adiciona efeito de ondulação ao clicar no botão
themeToggle.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    this.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
});

const PROFILE_NAME_KEY = 'perfilAtivoNome';
const PROFILE_IMAGE_KEY = 'perfilAtivoImagem';

/**
 * Inicializa o evento para salvar o perfil ativo no localStorage
 */
function initializeProfileSelection() {
    const profileLinks = document.querySelectorAll('.profiles a');
    profileLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            const profile = link.closest('.profile');
            if (!profile) return;

            const img = profile.querySelector('img');
            const caption = profile.querySelector('figcaption');

            if (img && caption) {
                localStorage.setItem(PROFILE_NAME_KEY, caption.textContent.trim());
                localStorage.setItem(PROFILE_IMAGE_KEY, img.src);
            }

            event.preventDefault();
            window.location.href = link.href;
        });
    });
}

function initializeApp() {
    initializeTheme();
    initializeProfileSelection();
}

// Inicializa o app quando o documento está pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}
