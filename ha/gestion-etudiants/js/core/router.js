// ========================================
// ROUTER.JS - Protection des pages et navigation
// ========================================

/**
 * Classe pour gérer la navigation et la protection des pages
 */
class Router {
    /**
     * Vérifie si l'utilisateur est connecté
     * @returns {boolean}
     */
    static isAuthenticated() {
        const currentUser = localStorage.getItem('currentUser');
        return currentUser !== null;
    }

    /**
     * Récupère l'utilisateur connecté
     * @returns {Object|null}
     */
    static getCurrentUser() {
        const userStr = localStorage.getItem('currentUser');
        return userStr ? JSON.parse(userStr) : null;
    }

    /**
     * Vérifie si l'utilisateur est admin
     * @returns {boolean}
     */
    static isAdmin() {
        const user = this.getCurrentUser();
        return user && user.role === 'admin';
    }

    /**
     * Protège une page - Redirige vers login si non connecté
     */
    static protectPage() {
        if (!this.isAuthenticated()) {
            window.location.href = 'index.html';
            return false;
        }
        return true;
    }

    /**
     * Redirige vers le dashboard si déjà connecté
     */
    static redirectIfAuthenticated() {
        if (this.isAuthenticated()) {
            window.location.href = 'dashboard.html';
        }
    }

    /**
     * Déconnexion
     */
    static logout() {
        localStorage.removeItem('currentUser');
        window.location.href = '../index.html';
    }

    /**
     * Initialise les informations utilisateur dans la navbar
     */
    static initUserInfo() {
        const user = this.getCurrentUser();
        if (!user) return;

        const userNameElements = document.querySelectorAll('#userName');
        userNameElements.forEach(el => {
            el.textContent = user.name;
        });

        const userRoleElements = document.querySelectorAll('#userRole');
        userRoleElements.forEach(el => {
            el.textContent = user.role === 'admin' ? 'Admin' : 'User';
        });
    }

    /**
     * Initialise le menu toggle pour mobile
     */
    static initMenuToggle() {
        const menuToggle = document.getElementById('menuToggle');
        const sidebar = document.getElementById('sidebar');
        
        if (!menuToggle || !sidebar) {
            console.warn('Menu toggle ou sidebar non trouvé');
            return;
        }

        // Vérifier si l'overlay existe déjà, sinon le créer
        let overlay = document.getElementById('sidebarOverlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'sidebar-overlay';
            overlay.id = 'sidebarOverlay';
            document.body.appendChild(overlay);
        }

        // Supprimer les anciens écouteurs d'événements pour éviter les doublons
        const newMenuToggle = menuToggle.cloneNode(true);
        menuToggle.parentNode.replaceChild(newMenuToggle, menuToggle);
        
        // Toggle sidebar
        newMenuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Menu toggle cliqué');
            sidebar.classList.toggle('active');
            overlay.classList.toggle('active');
        });

        // Fermer avec overlay
        overlay.addEventListener('click', () => {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        });

        // Fermer sur mobile quand on clique sur un lien
        const menuLinks = sidebar.querySelectorAll('.menu-item a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    sidebar.classList.remove('active');
                    overlay.classList.remove('active');
                }
            });
        });
        
        console.log('Menu toggle initialisé avec succès');
    }

    /**
     * Initialise le dropdown de langue
     */
    static initLanguageDropdown() {
        const langBtn = document.getElementById('langDropdownBtn');
        const dropdown = document.getElementById('langDropdown');
        
        if (!langBtn || !dropdown) return;

        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
        });

        // Fermer le dropdown si on clique ailleurs
        document.addEventListener('click', (e) => {
            if (!langBtn.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.style.display = 'none';
            }
        });

        // Fermer après sélection
        const dropdownLinks = dropdown.querySelectorAll('a');
        dropdownLinks.forEach(link => {
            link.addEventListener('click', () => {
                dropdown.style.display = 'none';
            });
        });
    }

    /**
     * Met à jour la langue affichée
     * @param {string} lang 
     */
    static updateCurrentLanguage(lang) {
        const currentLangElements = document.querySelectorAll('#currentLang');
        const langMap = {
            'fr': 'FR',
            'en': 'EN',
            'ar': 'AR'
        };
        
        currentLangElements.forEach(el => {
            el.textContent = langMap[lang] || 'FR';
        });
    }

    /**
     * Initialise tous les composants du router
     */
    static init() {
        // Protéger la page si nécessaire
        const isLoginPage = window.location.pathname.includes('index.html') || 
                           window.location.pathname === '/';
        
        if (!isLoginPage) {
            if (!this.protectPage()) return;
            this.initUserInfo();
        } else {
            this.redirectIfAuthenticated();
        }

        // Initialiser les composants
        this.initMenuToggle();
        this.initLanguageDropdown();
    }
}

/**
 * Fonction de déconnexion globale
 */
function logout() {
    Utils.confirm(getCurrentTranslation('navbar.confirmLogout', 'Êtes-vous sûr de vouloir vous déconnecter ?'))
        .then(confirmed => {
            if (confirmed) {
                Router.logout();
            }
        });
}

// Initialiser le router au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    Router.init();
});

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Router;
}
