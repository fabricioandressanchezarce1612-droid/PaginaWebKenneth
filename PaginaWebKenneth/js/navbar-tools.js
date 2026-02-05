// Navbar Tools - Search and Language Selector
// Este archivo maneja la funcionalidad de búsqueda e idioma en el navbar

// Toggle search overlay
window.toggleSearch = function() {
    const overlay = document.getElementById('search-overlay');
    const input = document.getElementById('search-input');
    overlay.classList.toggle('active');
    
    if (overlay.classList.contains('active')) {
        setTimeout(() => input.focus(), 300);
    }
};

// Toggle language dropdown
window.toggleLanguage = function() {
    const dropdown = document.getElementById('language-dropdown');
    dropdown.classList.toggle('active');
};

// Change language
let currentLang = 'es';
window.changeLanguage = function(lang) {
    currentLang = lang;
    
    // Update active state
    document.querySelectorAll('.lang-option').forEach(opt => {
        opt.classList.remove('active');
        if (opt.dataset.lang === lang) {
            opt.classList.add('active');
        }
    });
    
    // Close dropdown
    document.getElementById('language-dropdown').classList.remove('active');
    
    // Translate content
    translatePage(lang);
};

function translatePage(lang) {
    const translations = {
        es: {
            inicio: 'Inicio',
            aboutUs: 'About Us',
            productos: 'Productos',
            servicios: 'Servicios',
            contacto: 'Contacto',
            searchPlaceholder: 'Buscar productos...'
        },
        en: {
            inicio: 'Home',
            aboutUs: 'About Us',
            productos: 'Products',
            servicios: 'Services',
            contacto: 'Contact',
            searchPlaceholder: 'Search products...'
        }
    };

    const t = translations[lang];
    
    // Update menu
    const menuLinks = document.querySelectorAll('.menu a');
    if (menuLinks[0]) menuLinks[0].textContent = t.inicio;
    if (menuLinks[1]) menuLinks[1].textContent = t.aboutUs;
    if (menuLinks[2]) menuLinks[2].textContent = t.productos;
    if (menuLinks[3]) menuLinks[3].textContent = t.servicios;
    if (menuLinks[4]) menuLinks[4].textContent = t.contacto;
    
    // Update search placeholder
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.placeholder = t.searchPlaceholder;
}

// Close dropdowns when clicking outside
document.addEventListener('click', function(e) {
    if (!e.target.closest('#language-toggle') && !e.target.closest('#language-dropdown')) {
        const dropdown = document.getElementById('language-dropdown');
        if (dropdown) dropdown.classList.remove('active');
    }
});

// Close search with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const overlay = document.getElementById('search-overlay');
        if (overlay) overlay.classList.remove('active');
    }
});
