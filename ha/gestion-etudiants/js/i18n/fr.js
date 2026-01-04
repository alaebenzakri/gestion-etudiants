// ========================================
// FR.JS - Traductions françaises
// ========================================

const TRANSLATIONS_FR = {
    app: {
        title: 'Gestion Étudiants'
    },
    
    login: {
        title: 'Gestion des Étudiants',
        subtitle: 'Connectez-vous pour continuer',
        email: 'Email',
        password: 'Mot de passe',
        loginBtn: 'Se connecter',
        defaultAccounts: 'Comptes par défaut :',
        emailRequired: 'L\'email est requis',
        emailInvalid: 'Email invalide',
        passwordRequired: 'Le mot de passe est requis',
        passwordTooShort: 'Le mot de passe doit contenir au moins 6 caractères',
        invalidCredentials: 'Email ou mot de passe incorrect',
        successMessage: 'Bienvenue'
    },
    
    navbar: {
        logout: 'Déconnexion',
        confirmLogout: 'Êtes-vous sûr de vouloir vous déconnecter ?'
    },
    
    menu: {
        dashboard: 'Dashboard',
        students: 'Étudiants',
        classes: 'Classes',
        majors: 'Filières',
        teachers: 'Enseignants',
        enrollments: 'Inscriptions',
        resetData: 'Réinitialiser'
    },
    
    dashboard: {
        title: 'Tableau de Bord',
        subtitle: 'Vue d\'ensemble des statistiques',
        period: 'Période',
        day: 'Aujourd\'hui',
        week: 'Cette semaine',
        month: 'Ce mois',
        year: 'Cette année',
        filterBy: 'Filtrer par',
        all: 'Tous',
        byMajor: 'Par Filière',
        byClass: 'Par Classe',
        studentsByMajor: 'Étudiants par Filière',
        enrollmentsTrend: 'Évolution des Inscriptions',
        teachersByDepartment: 'Enseignants par Département',
        classesByLevel: 'Classes par Niveau',
        monthlyComparison: 'Comparaison Mensuelle'
    },
    
    students: {
        title: 'Gestion des Étudiants',
        addNew: 'Ajouter un étudiant',
        search: 'Rechercher un étudiant...',
        allMajors: 'Toutes les filières',
        allClasses: 'Toutes les classes',
        exportCSV: 'Export CSV',
        lastName: 'Nom',
        firstName: 'Prénom',
        phone: 'Téléphone',
        birthDate: 'Date de naissance',
        gender: 'Genre',
        major: 'Filière',
        class: 'Classe',
        address: 'Adresse',
        male: 'Homme',
        female: 'Femme',
        actions: 'Actions',
        details: 'Détails de l\'étudiant'
    },
    
    classes: {
        title: 'Gestion des Classes',
        addNew: 'Ajouter une classe',
        search: 'Rechercher...',
        allMajors: 'Toutes les filières',
        exportCSV: 'Export CSV',
        name: 'Nom de la classe',
        level: 'Niveau',
        major: 'Filière',
        capacity: 'Capacité',
        students: 'Effectif',
        room: 'Salle',
        actions: 'Actions'
    },
    
    majors: {
        title: 'Gestion des Filières',
        addNew: 'Ajouter une filière',
        search: 'Rechercher...',
        exportCSV: 'Export CSV',
        name: 'Nom de la filière',
        code: 'Code',
        department: 'Département',
        duration: 'Durée (années)',
        description: 'Description',
        actions: 'Actions'
    },
    
    teachers: {
        title: 'Gestion des Enseignants',
        addNew: 'Ajouter un enseignant',
        search: 'Rechercher...',
        allDepartments: 'Tous les départements',
        exportCSV: 'Export CSV',
        lastName: 'Nom',
        firstName: 'Prénom',
        phone: 'Téléphone',
        department: 'Département',
        specialty: 'Spécialité',
        grade: 'Grade',
        hireDate: 'Date de recrutement',
        actions: 'Actions'
    },
    
    enrollments: {
        title: 'Gestion des Inscriptions',
        addNew: 'Nouvelle inscription',
        search: 'Rechercher...',
        allYears: 'Toutes les années',
        allStatus: 'Tous les statuts',
        active: 'En cours',
        completed: 'Terminée',
        suspended: 'Suspendue',
        exportCSV: 'Export CSV',
        student: 'Étudiant',
        major: 'Filière',
        class: 'Classe',
        academicYear: 'Année universitaire',
        enrollmentDate: 'Date d\'inscription',
        status: 'Statut',
        actions: 'Actions'
    },
    
    common: {
        save: 'Enregistrer',
        cancel: 'Annuler',
        edit: 'Modifier',
        delete: 'Supprimer',
        view: 'Voir',
        exportPDF: 'Export PDF',
        search: 'Rechercher',
        filter: 'Filtrer',
        showing: 'Affichage de',
        to: 'à',
        of: 'sur',
        entries: 'entrées',
        noData: 'Aucune donnée disponible',
        confirmDelete: 'Êtes-vous sûr de vouloir supprimer cet élément ?',
        deleteSuccess: 'Élément supprimé avec succès',
        saveSuccess: 'Enregistré avec succès',
        updateSuccess: 'Mis à jour avec succès',
        error: 'Une erreur s\'est produite'
    },
    
    reset: {
        confirmMessage: 'Êtes-vous sûr de vouloir réinitialiser toutes les données ? Cette action est irréversible.',
        successMessage: 'Données réinitialisées avec succès !',
        errorMessage: 'Erreur lors de la réinitialisation des données.'
    },
    
    roles: {
        noPermission: 'Vous n\'avez pas la permission d\'effectuer cette action'
    }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TRANSLATIONS_FR;
}
