// ========================================
// STORAGE.JS - Gestion du localStorage
// ========================================

/**
 * Classe pour gérer toutes les opérations CRUD sur le localStorage
 * Utilise localStorage pour stocker les données de manière persistante
 */
class Storage {
    /**
     * Récupère toutes les données d'une entité
     * @param {string} key - Nom de l'entité (etudiants, classes, etc.)
     * @returns {Array} Tableau d'objets
     */
    static getAll(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error(`Erreur lors de la récupération de ${key}:`, error);
            return [];
        }
    }

    /**
     * Récupère un élément par son ID
     * @param {string} key - Nom de l'entité
     * @param {number|string} id - ID de l'élément
     * @returns {Object|null} Objet trouvé ou null
     */
    static getById(key, id) {
        const items = this.getAll(key);
        return items.find(item => item.id == id) || null;
    }

    /**
     * Sauvegarde toutes les données d'une entité
     * @param {string} key - Nom de l'entité
     * @param {Array} data - Tableau d'objets à sauvegarder
     * @returns {boolean} true si succès
     */
    static setAll(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error(`Erreur lors de la sauvegarde de ${key}:`, error);
            return false;
        }
    }

    /**
     * Ajoute un nouvel élément
     * @param {string} key - Nom de l'entité
     * @param {Object} item - Objet à ajouter
     * @returns {Object} Objet ajouté avec son ID
     */
    static add(key, item) {
        const items = this.getAll(key);
        
        // Générer un ID unique
        const newId = items.length > 0 
            ? Math.max(...items.map(i => i.id)) + 1 
            : 1;
        
        const newItem = {
            id: newId,
            ...item,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        items.push(newItem);
        this.setAll(key, items);
        
        return newItem;
    }

    /**
     * Met à jour un élément existant
     * @param {string} key - Nom de l'entité
     * @param {number|string} id - ID de l'élément
     * @param {Object} updates - Données à mettre à jour
     * @returns {Object|null} Objet mis à jour ou null
     */
    static update(key, id, updates) {
        const items = this.getAll(key);
        const index = items.findIndex(item => item.id == id);
        
        if (index === -1) {
            return null;
        }
        
        items[index] = {
            ...items[index],
            ...updates,
            id: items[index].id, // Préserver l'ID
            updatedAt: new Date().toISOString()
        };
        
        this.setAll(key, items);
        return items[index];
    }

    /**
     * Supprime un élément
     * @param {string} key - Nom de l'entité
     * @param {number|string} id - ID de l'élément
     * @returns {boolean} true si supprimé
     */
    static delete(key, id) {
        const items = this.getAll(key);
        const filteredItems = items.filter(item => item.id != id);
        
        if (filteredItems.length === items.length) {
            return false; // Aucun élément supprimé
        }
        
        this.setAll(key, filteredItems);
        return true;
    }

    /**
     * Recherche dans une entité
     * @param {string} key - Nom de l'entité
     * @param {Function} predicate - Fonction de filtrage
     * @returns {Array} Résultats filtrés
     */
    static search(key, predicate) {
        const items = this.getAll(key);
        return items.filter(predicate);
    }

    /**
     * Compte le nombre d'éléments
     * @param {string} key - Nom de l'entité
     * @returns {number} Nombre d'éléments
     */
    static count(key) {
        return this.getAll(key).length;
    }

    /**
     * Vérifie si une clé existe
     * @param {string} key - Nom de l'entité
     * @returns {boolean}
     */
    static exists(key) {
        return localStorage.getItem(key) !== null;
    }

    /**
     * Supprime toutes les données d'une entité
     * @param {string} key - Nom de l'entité
     */
    static clear(key) {
        localStorage.removeItem(key);
    }

    /**
     * Supprime toutes les données du localStorage
     */
    static clearAll() {
        localStorage.clear();
    }

    /**
     * Exporte toutes les données
     * @returns {Object} Toutes les données
     */
    static exportAll() {
        return {
            etudiants: this.getAll('etudiants'),
            classes: this.getAll('classes'),
            filieres: this.getAll('filieres'),
            enseignants: this.getAll('enseignants'),
            inscriptions: this.getAll('inscriptions')
        };
    }

    /**
     * Importe des données
     * @param {Object} data - Données à importer
     */
    static importAll(data) {
        Object.keys(data).forEach(key => {
            this.setAll(key, data[key]);
        });
    }
}

// Constantes pour les clés de localStorage
const STORAGE_KEYS = {
    ETUDIANTS: 'etudiants',
    CLASSES: 'classes',
    FILIERES: 'filieres',
    ENSEIGNANTS: 'enseignants',
    INSCRIPTIONS: 'inscriptions',
    USERS: 'users',
    CURRENT_USER: 'currentUser',
    LANGUAGE: 'language'
};

// Export pour utilisation dans d'autres fichiers
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Storage, STORAGE_KEYS };
}
