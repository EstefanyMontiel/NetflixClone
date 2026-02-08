// ==========================================
// LOGIN NETFLIX - JavaScript
// ==========================================

const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const submitBtn = document.querySelector('.submit-btn');

// ==========================================
// MOSTRAR/OCULTAR CONTRASEÑA
// ==========================================
togglePassword.addEventListener('click', function() {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    this.textContent = type === 'password' ? 'Mostrar' : 'Ocultar';
});

// ==========================================
// VALIDACIÓN Y ENVÍO DEL FORMULARIO
// ==========================================
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    
    // Validación simple
    if (!email || !password) {
        return;
    }
    
    // Efecto de carga
    submitBtn.classList.add('loading');
    submitBtn.textContent = '';
    
    // Simular proceso de login (1.5 segundos)
    setTimeout(() => {
        // Marcar como logueado
        sessionStorage.setItem('loggedIn', 'true');
        sessionStorage.setItem('userEmail', email);
        
        // Animación de salida
        document.querySelector('.netflix-login').style.animation = 'fadeOut 0.5s ease forwards';
        
        // Redirigir después de la animación
        setTimeout(() => {
            window.location.href = 'main.html'; // o 'index.html' si usaste la opción 2
        }, 500);
    }, 1500);
});

// ==========================================
// VALIDACIÓN EN TIEMPO REAL
// ==========================================
emailInput.addEventListener('blur', function() {
    if (this.value && !isValidEmail(this.value)) {
        this.classList.add('error');
    } else {
        this.classList.remove('error');
    }
});

passwordInput.addEventListener('blur', function() {
    if (this.value && this.value.length < 4) {
        this.classList.add('error');
    } else {
        this.classList.remove('error');
    }
});

// ==========================================
// FUNCIÓN DE VALIDACIÓN DE EMAIL
// ==========================================
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ==========================================
// ANIMACIÓN DE SALIDA
// ==========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        to {
            opacity: 0;
            filter: blur(10px);
            transform: scale(0.95);
        }
    }
`;
document.head.appendChild(style);

// ==========================================
// EFECTO DE PARTÍCULAS (OPCIONAL - EXTRA)
// ==========================================
console.log('🎬 Netflix Login Ready');