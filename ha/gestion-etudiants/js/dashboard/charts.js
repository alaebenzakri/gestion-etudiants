// ========================================
// CHARTS.JS - Gestion des graphiques
// ========================================

let chartsInstances = {};

/**
 * Crée le graphique en camembert (Étudiants par Filière)
 */
function createPieChart() {
    const canvas = document.getElementById('pieChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const etudiants = Storage.getAll('etudiants') || [];
    const filieres = Storage.getAll('filieres') || [];

    // Compter les étudiants par filière
    const filiereCount = {};
    etudiants.forEach(etudiant => {
        if (etudiant.filiereId) {
            filiereCount[etudiant.filiereId] = (filiereCount[etudiant.filiereId] || 0) + 1;
        }
    });

    const labels = [];
    const data = [];
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

    filieres.forEach((filiere, index) => {
        labels.push(filiere.nom || filiere.name || 'Filière ' + filiere.id);
        data.push(filiereCount[filiere.id] || 0);
    });

    // Détruire l'ancien graphique s'il existe
    if (chartsInstances.pieChart) {
        chartsInstances.pieChart.destroy();
    }

    chartsInstances.pieChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors.slice(0, labels.length),
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

/**
 * Crée le graphique en ligne (Évolution des Inscriptions)
 */
function createLineChart() {
    const canvas = document.getElementById('lineChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const inscriptions = Storage.getAll('inscriptions') || [];

    // Données par mois (simulées pour la démonstration)
    const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
    const data = Array(12).fill(0);

    // Compter les inscriptions par mois
    inscriptions.forEach(inscription => {
        if (inscription.dateInscription) {
            const date = new Date(inscription.dateInscription);
            const month = date.getMonth();
            data[month]++;
        }
    });

    // Détruire l'ancien graphique s'il existe
    if (chartsInstances.lineChart) {
        chartsInstances.lineChart.destroy();
    }

    chartsInstances.lineChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [{
                label: getCurrentTranslation('dashboard.enrollments', 'Inscriptions'),
                data: data,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });
}

/**
 * Crée le graphique en anneau (Enseignants par Département)
 */
function createDonutChart() {
    const canvas = document.getElementById('donutChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const enseignants = Storage.getAll('enseignants') || [];

    // Compter les enseignants par département
    const departementCount = {};
    enseignants.forEach(enseignant => {
        const dept = enseignant.departement || 'Non spécifié';
        departementCount[dept] = (departementCount[dept] || 0) + 1;
    });

    const labels = Object.keys(departementCount);
    const data = Object.values(departementCount);
    const colors = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

    // Détruire l'ancien graphique s'il existe
    if (chartsInstances.donutChart) {
        chartsInstances.donutChart.destroy();
    }

    chartsInstances.donutChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors.slice(0, labels.length),
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

/**
 * Crée le graphique en barres (Classes par Niveau)
 */
function createBarChart() {
    const canvas = document.getElementById('barChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const classes = Storage.getAll('classes') || [];

    // Compter les classes par niveau
    const niveauCount = {};
    classes.forEach(classe => {
        const niveau = classe.niveau || 'Non spécifié';
        niveauCount[niveau] = (niveauCount[niveau] || 0) + 1;
    });

    const labels = Object.keys(niveauCount);
    const data = Object.values(niveauCount);

    // Détruire l'ancien graphique s'il existe
    if (chartsInstances.barChart) {
        chartsInstances.barChart.destroy();
    }

    chartsInstances.barChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: getCurrentTranslation('dashboard.classes', 'Classes'),
                data: data,
                backgroundColor: '#f59e0b',
                borderRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });
}

/**
 * Crée le graphique en aire (Comparaison Mensuelle)
 */
function createAreaChart() {
    const canvas = document.getElementById('areaChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];

    // Données simulées pour 3 années
    const currentYear = new Date().getFullYear();
    const data2023 = [45, 52, 48, 65, 70, 75, 80, 85, 78, 82, 88, 95];
    const data2024 = [50, 58, 55, 72, 78, 82, 88, 92, 85, 90, 95, 102];
    const data2025 = [55, 63, 60, 78, 85, 90, 95, 98, 92, 96, 100, 110];

    // Détruire l'ancien graphique s'il existe
    if (chartsInstances.areaChart) {
        chartsInstances.areaChart.destroy();
    }

    chartsInstances.areaChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [
                {
                    label: '2023',
                    data: data2023,
                    borderColor: '#94a3b8',
                    backgroundColor: 'rgba(148, 163, 184, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: '2024',
                    data: data2024,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: currentYear.toString(),
                    data: data2025,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });
}

/**
 * Initialise tous les graphiques
 */
function initializeCharts() {
    if (typeof Chart === 'undefined') {
        console.error('Chart.js n\'est pas chargé');
        return;
    }

    createPieChart();
    createLineChart();
    createDonutChart();
    createBarChart();
    createAreaChart();
}

/**
 * Rafraîchit tous les graphiques
 */
function refreshCharts() {
    initializeCharts();
}

// Initialiser les graphiques au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initializeCharts, 100);
});
