// ========================================
// FILTERS.JS - Gestion des filtres du dashboard
// ========================================

/**
 * Initialise les filtres du dashboard
 */
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    if (filterButtons.length === 0) return;

    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(b => b.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            // Obtenir la période de filtrage
            const period = this.getAttribute('data-period');
            
            // Appliquer le filtre
            applyFilter(period);
        });
    });
}

/**
 * Applique le filtre selon la période sélectionnée
 * @param {string} period - La période ('all', 'month', 'week', 'day')
 */
function applyFilter(period) {
    console.log(`Filtre appliqué: ${period}`);
    
    // Ici, vous pouvez filtrer les données selon la période
    // et rafraîchir les graphiques et KPI
    
    const now = new Date();
    let startDate = new Date();
    
    switch(period) {
        case 'day':
            startDate.setDate(now.getDate() - 1);
            break;
        case 'week':
            startDate.setDate(now.getDate() - 7);
            break;
        case 'month':
            startDate.setMonth(now.getMonth() - 1);
            break;
        case 'all':
        default:
            startDate = new Date(0); // Début de l'époque Unix
            break;
    }
    
    // Rafraîchir les données avec le filtre
    if (typeof generateKPICards === 'function') {
        generateKPICards();
    }
    
    if (typeof refreshCharts === 'function') {
        refreshCharts();
    }
}

/**
 * Applique les filtres du dashboard
 * Fonction appelée par les selects dans le HTML
 */
function applyFilters() {
    const periodFilter = document.getElementById('periodFilter');
    const categoryFilter = document.getElementById('categoryFilter');
    
    if (periodFilter && categoryFilter) {
        const period = periodFilter.value;
        const category = categoryFilter.value;
        
        console.log('Filtres appliqués:', { period, category });
        
        // Rafraîchir les KPI et graphiques
        if (typeof generateKPICards === 'function') {
            generateKPICards();
        }
        
        if (typeof refreshCharts === 'function') {
            refreshCharts();
        }
        
        // Afficher une notification
        if (typeof Utils !== 'undefined' && Utils.showNotification) {
            Utils.showNotification('Filtres appliqués avec succès', 'success');
        }
    }
}

/**
 * Gestion du dropdown de langue
 */
function initializeLanguageDropdown() {
    const langBtn = document.getElementById('langDropdownBtn');
    const langDropdown = document.getElementById('langDropdown');
    
    if (!langBtn || !langDropdown) return;

    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('show');
    });

    // Fermer le dropdown si on clique ailleurs
    document.addEventListener('click', () => {
        langDropdown.classList.remove('show');
    });
}

/**
 * Initialise tous les éléments interactifs du dashboard
 */
document.addEventListener('DOMContentLoaded', () => {
    initializeFilters();
    initializeLanguageDropdown();
});
