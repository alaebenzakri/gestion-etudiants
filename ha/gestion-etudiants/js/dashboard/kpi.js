// ========================================
// KPI.JS - Gestion des indicateurs clés
// ========================================

/**
 * Génère les cartes KPI du dashboard
 */
function generateKPICards() {
    const kpiGrid = document.getElementById('kpiGrid');
    if (!kpiGrid) return;

    // Récupérer les données
    const etudiants = Storage.getAll('etudiants') || [];
    const classes = Storage.getAll('classes') || [];
    const filieres = Storage.getAll('filieres') || [];
    const enseignants = Storage.getAll('enseignants') || [];
    const inscriptions = Storage.getAll('inscriptions') || [];

    // Calculer les statistiques
    const totalEtudiants = etudiants.length;
    const totalClasses = classes.length;
    const totalFilieres = filieres.length;
    const totalEnseignants = enseignants.length;
    const totalInscriptions = inscriptions.length;

    // Créer les cartes KPI
    const kpis = [
        {
            title: getCurrentTranslation('dashboard.totalStudents', 'Total Étudiants'),
            value: totalEtudiants,
            icon: 'fa-user-graduate',
            color: 'primary',
            change: '+12%'
        },
        {
            title: getCurrentTranslation('dashboard.totalClasses', 'Total Classes'),
            value: totalClasses,
            icon: 'fa-chalkboard',
            color: 'success',
            change: '+5%'
        },
        {
            title: getCurrentTranslation('dashboard.totalMajors', 'Total Filières'),
            value: totalFilieres,
            icon: 'fa-book',
            color: 'warning',
            change: '+2%'
        },
        {
            title: getCurrentTranslation('dashboard.totalTeachers', 'Total Enseignants'),
            value: totalEnseignants,
            icon: 'fa-chalkboard-teacher',
            color: 'info',
            change: '+8%'
        }
    ];

    // Générer le HTML
    kpiGrid.innerHTML = kpis.map(kpi => `
        <div class="kpi-card ${kpi.color}">
            <div class="kpi-icon">
                <i class="fas ${kpi.icon}"></i>
            </div>
            <div class="kpi-content">
                <h3>${kpi.value}</h3>
                <p>${kpi.title}</p>
                <span class="kpi-change">
                    <i class="fas fa-arrow-up"></i> ${kpi.change}
                </span>
            </div>
        </div>
    `).join('');
}

/**
 * Initialise les KPI au chargement de la page
 */
document.addEventListener('DOMContentLoaded', () => {
    // Protéger la page
    if (typeof Router !== 'undefined') {
        Router.protectPage();
        Router.initUserInfo();
        Router.initMenuToggle();
    }

    // Générer les KPI
    generateKPICards();

    // Mettre à jour toutes les 30 secondes
    setInterval(generateKPICards, 30000);
});
