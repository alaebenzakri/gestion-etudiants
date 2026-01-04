// ========================================
// UTILS.JS - Fonctions utilitaires
// ========================================

/**
 * Fonctions utilitaires pour le projet
 */
const Utils = {
    /**
     * Formate une date au format français
     * @param {string|Date} date 
     * @returns {string}
     */
    formatDate(date) {
        if (!date) return '';
        const d = new Date(date);
        return d.toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },

    /**
     * Formate une date courte (JJ/MM/AAAA)
     * @param {string|Date} date 
     * @returns {string}
     */
    formatDateShort(date) {
        if (!date) return '';
        const d = new Date(date);
        return d.toLocaleDateString('fr-FR');
    },

    /**
     * Calcule l'âge à partir d'une date de naissance
     * @param {string} birthDate 
     * @returns {number}
     */
    calculateAge(birthDate) {
        const today = new Date();
        const birth = new Date(birthDate);
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        
        return age;
    },

    /**
     * Valide un email
     * @param {string} email 
     * @returns {boolean}
     */
    isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    /**
     * Valide un numéro de téléphone
     * @param {string} phone 
     * @returns {boolean}
     */
    isValidPhone(phone) {
        const regex = /^[\d\s\-\+\(\)]{10,}$/;
        return regex.test(phone);
    },

    /**
     * Génère un ID unique
     * @returns {string}
     */
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    /**
     * Capitalise la première lettre
     * @param {string} str 
     * @returns {string}
     */
    capitalize(str) {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    },

    /**
     * Formate un nom complet
     * @param {string} prenom 
     * @param {string} nom 
     * @returns {string}
     */
    formatFullName(prenom, nom) {
        return `${this.capitalize(prenom)} ${nom.toUpperCase()}`;
    },

    /**
     * Recherche dans un tableau d'objets
     * @param {Array} items 
     * @param {string} searchTerm 
     * @param {Array} fields - Champs à rechercher
     * @returns {Array}
     */
    search(items, searchTerm, fields = []) {
        if (!searchTerm) return items;
        
        const term = searchTerm.toLowerCase().trim();
        
        return items.filter(item => {
            return fields.some(field => {
                const value = String(item[field] || '').toLowerCase();
                return value.includes(term);
            });
        });
    },

    /**
     * Tri un tableau d'objets
     * @param {Array} items 
     * @param {string} field 
     * @param {string} order - 'asc' ou 'desc'
     * @returns {Array}
     */
    sort(items, field, order = 'asc') {
        return [...items].sort((a, b) => {
            const aVal = a[field];
            const bVal = b[field];
            
            if (typeof aVal === 'string') {
                return order === 'asc' 
                    ? aVal.localeCompare(bVal)
                    : bVal.localeCompare(aVal);
            }
            
            return order === 'asc' 
                ? aVal - bVal
                : bVal - aVal;
        });
    },

    /**
     * Pagination
     * @param {Array} items 
     * @param {number} page 
     * @param {number} pageSize 
     * @returns {Object}
     */
    paginate(items, page = 1, pageSize = 25) {
        const totalItems = items.length;
        const totalPages = Math.ceil(totalItems / pageSize);
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        
        return {
            items: items.slice(start, end),
            page,
            pageSize,
            totalItems,
            totalPages,
            hasNext: page < totalPages,
            hasPrev: page > 1
        };
    },

    /**
     * Export vers CSV
     * @param {Array} data 
     * @param {string} filename 
     * @param {Array} columns - Colonnes à exporter
     */
    exportToCSV(data, filename, columns) {
        // Créer les en-têtes
        const headers = columns.map(col => col.label).join(',');
        
        // Créer les lignes
        const rows = data.map(item => {
            return columns.map(col => {
                let value = item[col.key] || '';
                // Échapper les virgules et guillemets
                if (typeof value === 'string') {
                    value = value.replace(/"/g, '""');
                    if (value.includes(',') || value.includes('"')) {
                        value = `"${value}"`;
                    }
                }
                return value;
            }).join(',');
        });
        
        const csv = [headers, ...rows].join('\n');
        
        // Télécharger le fichier
        const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
    },

    /**
     * Affiche un message de notification
     * @param {string} message 
     * @param {string} type - 'success', 'error', 'warning', 'info'
     */
    showNotification(message, type = 'info') {
        // Créer l'élément de notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${this.getNotificationIcon(type)}"></i>
            <span>${message}</span>
        `;
        
        // Style inline pour la notification
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            padding: 16px 24px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            gap: 12px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            max-width: 400px;
        `;
        
        // Couleur selon le type
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#3b82f6'
        };
        notification.style.borderLeft = `4px solid ${colors[type]}`;
        
        document.body.appendChild(notification);
        
        // Supprimer après 3 secondes
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    },

    /**
     * Récupère l'icône pour une notification
     * @param {string} type 
     * @returns {string}
     */
    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    },

    /**
     * Affiche un modal de confirmation
     * @param {string} message 
     * @returns {Promise<boolean>}
     */
    confirm(message) {
        return new Promise((resolve) => {
            const confirmed = window.confirm(message);
            resolve(confirmed);
        });
    },

    /**
     * Débounce une fonction
     * @param {Function} func 
     * @param {number} delay 
     * @returns {Function}
     */
    debounce(func, delay = 300) {
        let timeoutId;
        return function (...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(this, args), delay);
        };
    },

    /**
     * Clone profond d'un objet
     * @param {Object} obj 
     * @returns {Object}
     */
    deepClone(obj) {
        return JSON.parse(JSON.stringify(obj));
    },

    /**
     * Génère des couleurs aléatoires pour les graphiques
     * @param {number} count 
     * @returns {Array}
     */
    generateColors(count) {
        const colors = [
            '#4f46e5', '#06b6d4', '#10b981', '#f59e0b',
            '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6',
            '#f97316', '#84cc16', '#6366f1', '#a855f7'
        ];
        
        const result = [];
        for (let i = 0; i < count; i++) {
            result.push(colors[i % colors.length]);
        }
        return result;
    },

    /**
     * Formate un nombre avec des espaces
     * @param {number} num 
     * @returns {string}
     */
    formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    },

    /**
     * Calcule un pourcentage
     * @param {number} value 
     * @param {number} total 
     * @returns {number}
     */
    percentage(value, total) {
        if (total === 0) return 0;
        return Math.round((value / total) * 100);
    }
};

// Ajouter les styles d'animation pour les notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Utils;
}
