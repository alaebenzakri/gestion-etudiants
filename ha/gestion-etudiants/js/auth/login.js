// ========================================
// LOGIN.JS - Gestion de l'authentification
// ========================================

/**
 * Utilisateurs par défaut
 */
const DEFAULT_USERS = [
    {
        id: 1,
        email: 'admin@app.com',
        password: 'admin123',
        name: 'Administrateur',
        role: 'admin'
    },
    {
        id: 2,
        email: 'user@app.com',
        password: 'user123',
        name: 'Utilisateur',
        role: 'user'
    }
];

/**
 * Initialise les utilisateurs par défaut
 */
function initializeUsers() {
    if (!Storage.exists('users')) {
        Storage.setAll('users', DEFAULT_USERS);
    }
}

/**
 * Validation du formulaire de connexion
 */
function validateLoginForm(email, password) {
    const errors = {};
    
    // Validation email
    if (!email) {
        errors.email = getCurrentTranslation('login.emailRequired', 'L\'email est requis');
    } else if (!Utils.isValidEmail(email)) {
        errors.email = getCurrentTranslation('login.emailInvalid', 'Email invalide');
    }
    
    // Validation mot de passe
    if (!password) {
        errors.password = getCurrentTranslation('login.passwordRequired', 'Le mot de passe est requis');
    } else if (password.length < 6) {
        errors.password = getCurrentTranslation('login.passwordTooShort', 'Le mot de passe doit contenir au moins 6 caractères');
    }
    
    return errors;
}

/**
 * Affiche les erreurs de validation
 */
function displayErrors(errors) {
    // Réinitialiser les erreurs
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
    });
    
    document.querySelectorAll('input').forEach(input => {
        input.style.borderColor = '';
    });
    
    // Afficher les nouvelles erreurs
    Object.keys(errors).forEach(field => {
        const errorEl = document.getElementById(`${field}Error`);
        const inputEl = document.getElementById(field);
        
        if (errorEl) {
            errorEl.textContent = errors[field];
        }
        
        if (inputEl) {
            inputEl.style.borderColor = '#ef4444';
        }
    });
}

/**
 * Authentifie un utilisateur
 */
function authenticateUser(email, password) {
    const users = Storage.getAll('users');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Créer une session
        const session = {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('currentUser', JSON.stringify(session));
        return { success: true, user: session };
    }
    
    return { 
        success: false, 
        message: getCurrentTranslation('login.invalidCredentials', 'Email ou mot de passe incorrect')
    };
}

/**
 * Gestion de la soumission du formulaire
 */
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    // Validation
    const errors = validateLoginForm(email, password);
    
    if (Object.keys(errors).length > 0) {
        displayErrors(errors);
        return;
    }
    
    // Authentification
    const result = authenticateUser(email, password);
    
    if (result.success) {
        Utils.showNotification(
            getCurrentTranslation('login.successMessage', `Bienvenue ${result.user.name}!`),
            'success'
        );
        
        // Redirection après 500ms
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 500);
    } else {
        displayErrors({ password: result.message });
        Utils.showNotification(result.message, 'error');
    }
}

/**
 * Initialisation de la page de connexion
 */
document.addEventListener('DOMContentLoaded', () => {
    // Initialiser les utilisateurs
    initializeUsers();
    
    // Gérer la soumission du formulaire
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Validation en temps réel
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    if (emailInput) {
        emailInput.addEventListener('input', () => {
            const errorEl = document.getElementById('emailError');
            if (errorEl.textContent) {
                errorEl.textContent = '';
                emailInput.style.borderColor = '';
            }
        });
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('input', () => {
            const errorEl = document.getElementById('passwordError');
            if (errorEl.textContent) {
                errorEl.textContent = '';
                passwordInput.style.borderColor = '';
            }
        });
    }
});
