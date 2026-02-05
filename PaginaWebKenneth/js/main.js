// ========================================
// SCRIPT PRINCIPAL
// ========================================

import { auth } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

let usuarioActual = null;

// Verificar estado de autenticación
onAuthStateChanged(auth, (user) => {
    usuarioActual = user;
    actualizarBarraNavegacion();
});

// Actualizar barra de navegación según estado de autenticación
function actualizarBarraNavegacion() {
    const menu = document.querySelector('.menu ul');
    let botonAuth = document.getElementById('boton-auth');
    const isInPages = window.location.pathname.includes('/pages/');
    const misCotizacionesHref = isInPages ? 'mis-cotizaciones.html' : 'pages/mis-cotizaciones.html';
    const loginHref = isInPages ? '../login.html' : 'login.html';
    
    if (!botonAuth && menu) {
        botonAuth = document.createElement('li');
        botonAuth.id = 'boton-auth';
        botonAuth.style.marginLeft = 'auto';
        menu.appendChild(botonAuth);
    }
    
    if (botonAuth) {
        if (usuarioActual) {
            botonAuth.innerHTML = `
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <a href="${misCotizacionesHref}" style="color: #0066cc; font-weight: 700;">Mis Cotizaciones</a>
                    <button onclick="logout()" style="background: #FF6B35; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; font-weight: 700;">Salir</button>
                </div>
            `;
        }
    }
}

// Función de logout global
window.logout = async function() {
    await signOut(auth);
    const isInPages = window.location.pathname.includes('/pages/');
    window.location.href = isInPages ? '../index.html' : 'index.html';
};

document.addEventListener('DOMContentLoaded', function() {
    console.log('Página cargada correctamente');
    
    // Inicializar menú responsivo
    initMenuResponsivo();
    
    // Inicializar animaciones al scroll
    initScrollAnimations();
    
    // Actualizar barra de navegación
    actualizarBarraNavegacion();
});

// ========================================
// MENÚ RESPONSIVO
// ========================================

function initMenuResponsivo() {
    // Aquí irá la lógica para menú hamburguesa en móviles
}

// ========================================
// ANIMACIONES AL SCROLL
// ========================================

function initScrollAnimations() {
    const elements = document.querySelectorAll('.servicio-card, .especialidad-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// ========================================
// FUNCIONES ÚTILES
// ========================================

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', function() {
        // Aquí irá el código para cerrar menú móvil
    });
});
