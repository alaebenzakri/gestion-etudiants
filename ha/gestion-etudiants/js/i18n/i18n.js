// ========================================
// I18N.JS - Système d'internationalisation
// ========================================

/**
 * Classe pour gérer l'internationalisation
 */
class I18n {
    constructor() {
        this.currentLang = localStorage.getItem('language') || 'fr';
        this.translations = {
            fr: typeof TRANSLATIONS_FR !== 'undefined' ? TRANSLATIONS_FR : {},
            en: typeof TRANSLATIONS_EN !== 'undefined' ? TRANSLATIONS_EN : {},
            ar: typeof TRANSLATIONS_AR !== 'undefined' ? TRANSLATIONS_AR : {}
        };
    }

    /**
     * Change la langue
     * @param {string} lang 
     */
    setLanguage(lang) {
        if (['fr', 'en', 'ar'].includes(lang)) {
            this.currentLang = lang;
            localStorage.setItem('language', lang);
            this.applyLanguage();
        }
    }

    /**
     * Récupère la langue courante
     * @returns {string}
     */
    getLanguage() {
        return this.currentLang;
    }

    /**
     * Récupère une traduction
     * @param {string} key 
     * @param {string} defaultValue 
     * @returns {string}
     */
    t(key, defaultValue = '') {
        const keys = key.split('.');
        let value = this.translations[this.currentLang];
        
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
     * Applique la langue à la page
     */
    applyLanguage() {
        // Direction du texte (RTL pour l'arabe)
        if (this.currentLang === 'ar') {
            document.documentElement.setAttribute('dir', 'rtl');
            document.documentElement.setAttribute('lang', 'ar');
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
            document.documentElement.setAttribute('lang', this.currentLang);
        }

        // Traduire les éléments
        this.translateElements();
    }

    /**
     * Traduit tous les éléments de la page
     */
    translateElements() {
        // Éléments avec data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = this.t(key, el.textContent);
            el.textContent = translation;
        });

        // Placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            const translation = this.t(key, el.placeholder);
            el.placeholder = translation;
        });

        // Titres
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            const translation = this.t(key, el.title);
            el.title = translation;
        });
    }
}

// Instance globale
const i18n = new I18n();

// Fonctions globales pour compatibilité
function getCurrentTranslation(key, defaultValue = '') {
    return i18n.t(key, defaultValue);
}

function applyTranslations() {
    i18n.applyLanguage();
}

// Initialiser au chargement
document.addEventListener('DOMContentLoaded', () => {
    i18n.applyLanguage();
});

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = I18n;
}
