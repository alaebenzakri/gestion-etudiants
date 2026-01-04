// ========================================
// ROLES.JS - Gestion des rôles et permissions
// ========================================

/**
 * Permissions par rôle
 */
const PERMISSIONS = {
    admin: {
        canCreate: true,
        canRead: true,
        canUpdate: true,
        canDelete: true,
        canExport: true,
        canReset: true,
        canManageUsers: true
    },
    user: {
        canCreate: false,
        canRead: true,
        canUpdate: false,
        canDelete: false,
        canExport: true,
        canReset: false,
        canManageUsers: false
    }
};

/**
 * Classe pour gérer les rôles et permissions
 */
class RoleManager {
    /**
     * Vérifie si l'utilisateur a une permission
     * @param {string} permission 
     * @returns {boolean}
     */
    static hasPermission(permission) {
        const user = Router.getCurrentUser();
        if (!user) return false;
        
        const userPermissions = PERMISSIONS[user.role] || PERMISSIONS.user;
        return userPermissions[permission] || false;
    }

    /**
     * Désactive les boutons selon les permissions
     */
    static applyPermissions() {
        const user = Router.getCurrentUser();
        if (!user) return;
        
        const permissions = PERMISSIONS[user.role] || PERMISSIONS.user;
        
        // Désactiver les boutons de création
        if (!permissions.canCreate) {
            document.querySelectorAll('[data-permission="create"]').forEach(btn => {
                btn.style.display = 'none';
            });
            
            document.querySelectorAll('.btn-primary:not([type="submit"])').forEach(btn => {
                if (btn.textContent.includes('Ajouter') || 
                    btn.textContent.includes('Add') ||
                    btn.textContent.includes('إضافة')) {
                    btn.style.display = 'none';
                }
            });
        }
        
        // Désactiver les boutons de modification
        if (!permissions.canUpdate) {
            document.querySelectorAll('[data-permission="update"]').forEach(btn => {
                btn.disabled = true;
                btn.style.opacity = '0.5';
                btn.style.cursor = 'not-allowed';
            });
            
            document.querySelectorAll('.btn-edit').forEach(btn => {
                btn.disabled = true;
                btn.style.opacity = '0.5';
                btn.style.cursor = 'not-allowed';
            });
        }
        
        // Désactiver les boutons de suppression
        if (!permissions.canDelete) {
            document.querySelectorAll('[data-permission="delete"]').forEach(btn => {
                btn.style.display = 'none';
            });
            
            document.querySelectorAll('.btn-delete').forEach(btn => {
                btn.style.display = 'none';
            });
        }
        
        // Désactiver la réinitialisation
        if (!permissions.canReset) {
            document.querySelectorAll('[onclick="resetData()"]').forEach(btn => {
                btn.style.display = 'none';
            });
        }
    }

    /**
     * Affiche un message d'erreur de permission
     */
    static showPermissionError() {
        Utils.showNotification(
            getCurrentTranslation('roles.noPermission', 'Vous n\'avez pas la permission d\'effectuer cette action'),
            'error'
        );
    }

    /**
     * Vérifie la permission avant une action
     * @param {string} permission 
     * @param {Function} callback 
     */
    static checkAndExecute(permission, callback) {
        if (this.hasPermission(permission)) {
            callback();
        } else {
            this.showPermissionError();
        }
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RoleManager, PERMISSIONS };
}
