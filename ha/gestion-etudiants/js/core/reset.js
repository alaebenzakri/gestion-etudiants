// ========================================
// RESET.JS - Réinitialisation des données
// ========================================

/**
 * Fonction pour réinitialiser toutes les données
 */
async function resetData() {
    const confirmed = await Utils.confirm(
        getCurrentTranslation('reset.confirmMessage', 
        'Êtes-vous sûr de vouloir réinitialiser toutes les données ? Cette action est irréversible.')
    );
    
    if (!confirmed) return;

    try {
        // Charger les données initiales
        const response = await fetch('data/initialData.json');
        
        if (!response.ok) {
            throw new Error('Impossible de charger les données initiales');
        }
        
        const initialData = await response.json();
        
        // Sauvegarder dans localStorage
        Storage.setAll('filieres', initialData.filieres);
        Storage.setAll('classes', initialData.classes);
        Storage.setAll('enseignants', initialData.enseignants);
        Storage.setAll('etudiants', initialData.etudiants);
        Storage.setAll('inscriptions', initialData.inscriptions);
        
        Utils.showNotification(
            getCurrentTranslation('reset.successMessage', 'Données réinitialisées avec succès !'),
            'success'
        );
        
        // Recharger la page après 1 seconde
        setTimeout(() => {
            window.location.reload();
        }, 1000);
        
    } catch (error) {
        console.error('Erreur lors de la réinitialisation:', error);
        Utils.showNotification(
            getCurrentTranslation('reset.errorMessage', 'Erreur lors de la réinitialisation des données.'),
            'error'
        );
    }
}

/**
 * Initialiser les données au premier chargement
 */
function initializeDataIfEmpty() {
    console.log('Vérification et initialisation des données...');
    
    // Toujours créer les données si elles n'existent pas
    const hasEtudiants = Storage.exists('etudiants') && Storage.count('etudiants') > 0;
    
    if (hasEtudiants) {
        console.log('Données déjà présentes dans le localStorage');
        return;
    }
    
    console.log('Aucune donnée trouvée, création des données par défaut...');
    createDefaultData();
}

/**
 * Crée des données par défaut si le fichier JSON n'est pas disponible
 */
function createDefaultData() {
    console.log('Création de données par défaut...');
    
    // Filières
    const filieres = [
        { id: 1, nom: 'Informatique', code: 'INFO', departement: 'Sciences', duree: 3, description: 'Licence en Informatique' },
        { id: 2, nom: 'Mathématiques', code: 'MATH', departement: 'Sciences', duree: 3, description: 'Licence en Mathématiques' },
        { id: 3, nom: 'Physique', code: 'PHYS', departement: 'Sciences', duree: 3, description: 'Licence en Physique' }
    ];
    
    // Classes
    const classes = [
        { id: 1, nom: 'INFO-L1-A', niveau: '1', filiereId: 1, filiere: 'Informatique', capacite: 30, effectif: 0, salle: 'A101' },
        { id: 2, nom: 'INFO-L2-A', niveau: '2', filiereId: 1, filiere: 'Informatique', capacite: 30, effectif: 0, salle: 'A102' },
        { id: 3, nom: 'MATH-L1-A', niveau: '1', filiereId: 2, filiere: 'Mathématiques', capacite: 25, effectif: 0, salle: 'B101' }
    ];
    
    // Enseignants
    const enseignants = [
        { id: 1, nom: 'Moussammi', prenom: 'Nouhaila', email: 'n.moussammi@universite.ma', telephone: '0612345678', departement: 'Informatique', specialite: 'Programmation Web', grade: 'Professeur', dateRecrutement: '2020-09-01' },
        { id: 2, nom: 'Alami', prenom: 'Hassan', email: 'h.alami@universite.ma', telephone: '0612345679', departement: 'Mathématiques', specialite: 'Algèbre', grade: 'Maître de conférences', dateRecrutement: '2019-09-01' }
    ];
    
    // Étudiants
    const etudiants = [
        { id: 1, nom: 'BENNANI', prenom: 'Ahmed', email: 'ahmed.bennani@etudiant.ma', telephone: '0712345678', dateNaissance: '2003-05-15', genre: 'M', filiereId: 1, filiere: 'Informatique', classeId: 1, classe: 'INFO-L1-A', adresse: '12 Rue Mohammed V, Rabat' },
        { id: 2, nom: 'TAZI', prenom: 'Fatima', email: 'fatima.tazi@etudiant.ma', telephone: '0712345679', dateNaissance: '2004-03-20', genre: 'F', filiereId: 1, filiere: 'Informatique', classeId: 1, classe: 'INFO-L1-A', adresse: '45 Avenue Hassan II, Casablanca' },
        { id: 3, nom: 'EL AMRANI', prenom: 'Youssef', email: 'youssef.elamrani@etudiant.ma', telephone: '0712345680', dateNaissance: '2003-08-12', genre: 'M', filiereId: 1, filiere: 'Informatique', classeId: 1, classe: 'INFO-L1-A', adresse: '78 Boulevard Zerktouni, Marrakech' },
        { id: 4, nom: 'LAZRAK', prenom: 'Salma', email: 'salma.lazrak@etudiant.ma', telephone: '0712345681', dateNaissance: '2004-01-25', genre: 'F', filiereId: 1, filiere: 'Informatique', classeId: 2, classe: 'INFO-L2-A', adresse: '23 Rue de Fès, Rabat' },
        { id: 5, nom: 'HAMDI', prenom: 'Omar', email: 'omar.hamdi@etudiant.ma', telephone: '0712345684', dateNaissance: '2003-12-05', genre: 'M', filiereId: 2, filiere: 'Mathématiques', classeId: 3, classe: 'MATH-L1-A', adresse: '34 Boulevard Hassan II, Kenitra' }
    ];
    
    // Inscriptions
    const inscriptions = [
        { id: 1, etudiantId: 1, etudiant: 'Ahmed BENNANI', filiereId: 1, filiere: 'Informatique', classeId: 1, classe: 'INFO-L1-A', anneeUniversitaire: '2025-2026', dateInscription: '2025-09-01', statut: 'En cours' },
        { id: 2, etudiantId: 2, etudiant: 'Fatima TAZI', filiereId: 1, filiere: 'Informatique', classeId: 1, classe: 'INFO-L1-A', anneeUniversitaire: '2025-2026', dateInscription: '2025-09-01', statut: 'En cours' },
        { id: 3, etudiantId: 3, etudiant: 'Youssef EL AMRANI', filiereId: 1, filiere: 'Informatique', classeId: 1, classe: 'INFO-L1-A', anneeUniversitaire: '2025-2026', dateInscription: '2025-09-02', statut: 'En cours' },
        { id: 4, etudiantId: 4, etudiant: 'Salma LAZRAK', filiereId: 1, filiere: 'Informatique', classeId: 2, classe: 'INFO-L2-A', anneeUniversitaire: '2025-2026', dateInscription: '2025-09-01', statut: 'En cours' },
        { id: 5, etudiantId: 5, etudiant: 'Omar HAMDI', filiereId: 2, filiere: 'Mathématiques', classeId: 3, classe: 'MATH-L1-A', anneeUniversitaire: '2025-2026', dateInscription: '2025-09-03', statut: 'En cours' }
    ];
    
    // Sauvegarder
    Storage.setAll('filieres', filieres);
    Storage.setAll('classes', classes);
    Storage.setAll('enseignants', enseignants);
    Storage.setAll('etudiants', etudiants);
    Storage.setAll('inscriptions', inscriptions);
    
    console.log('Données par défaut créées');
}

// Initialiser les données IMMÉDIATEMENT au chargement du script
// (pas au DOMContentLoaded pour éviter les problèmes de timing)
initializeDataIfEmpty();

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { resetData, initializeDataIfEmpty, createDefaultData };
}
