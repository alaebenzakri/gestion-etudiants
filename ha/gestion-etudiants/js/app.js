// ========================================
// APP.JS - Point d'entrée principal
// ========================================

/**
 * Initialisation globale de l'application
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎓 Application Gestion Étudiants - Démarrée');
    
    // 1. Initialiser la langue
    const savedLang = localStorage.getItem('language') || 'fr';
    if (typeof changeLanguage === 'function') {
        changeLanguage(savedLang);
    }
    
    // 2. Appliquer les permissions selon le rôle
    if (typeof RoleManager !== 'undefined') {
        RoleManager.applyPermissions();
    }
    
    // 3. Initialiser les données si vide
    if (typeof initializeDataIfEmpty === 'function') {
        initializeDataIfEmpty();
    }
    
    // 4. Log pour debug
    if (Router && Router.getCurrentUser()) {
        const user = Router.getCurrentUser();
        console.log(`👤 Utilisateur connecté: ${user.name} (${user.role})`);
    }
});

/**
 * Gestion globale du changement de langue
 */
function changeLanguage(lang) {
    localStorage.setItem('language', lang);
    
    // Mettre à jour la direction du texte
    if (lang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', lang);
    }
    
    // Mettre à jour les boutons de langue
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
    
    // Mettre à jour l'affichage de la langue courante
    if (typeof Router !== 'undefined' && Router.updateCurrentLanguage) {
        Router.updateCurrentLanguage(lang);
    }
    
    // Appliquer les traductions
    if (typeof applyTranslations === 'function') {
        applyTranslations();
    }
}

/**
 * Récupère une traduction
 */
function getCurrentTranslation(key, defaultValue = '') {
    const lang = localStorage.getItem('language') || 'fr';
    const translations = {
        'fr': typeof TRANSLATIONS_FR !== 'undefined' ? TRANSLATIONS_FR : {},
        'en': typeof TRANSLATIONS_EN !== 'undefined' ? TRANSLATIONS_EN : {},
        'ar': typeof TRANSLATIONS_AR !== 'undefined' ? TRANSLATIONS_AR : {}
    };
    
    const keys = key.split('.');
    let value = translations[lang];
    
    for (const k of keys) {
        if (value && typeof value === 'object') {
            value = value[k];
        } else {
            return defaultValue;
        }
    }
    
    return value || defaultValue;
}

/**
 * Applique les traductions à la page
 */
function applyTranslations() {
    // Traduire les éléments avec data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const translation = getCurrentTranslation(key, el.textContent);
        el.textContent = translation;
    });
    
    // Traduire les placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        const translation = getCurrentTranslation(key, el.placeholder);
        el.placeholder = translation;
    });
}

// Export pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { changeLanguage, getCurrentTranslation, applyTranslations };
}
