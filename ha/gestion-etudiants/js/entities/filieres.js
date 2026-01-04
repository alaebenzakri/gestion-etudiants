// ========================================
// FILIERES.JS - Gestion des Filières
// ========================================

let currentFiliereId = null;

/**
 * Charge et affiche toutes les filières
 */
function loadFilieres() {
    const filieres = Storage.getAll('filieres');
    const tbody = document.querySelector('#filieresTable tbody');
    
    if (!tbody) return;
    
    if (filieres.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px;">
                    <i class="fas fa-inbox" style="font-size: 48px; color: #94a3b8; margin-bottom: 16px;"></i>
                    <p style="color: #64748b; font-size: 16px;" data-i18n="common.noData">Aucune filière trouvée</p>
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = filieres.map(filiere => `
        <tr>
            <td>${filiere.id}</td>
            <td>${filiere.nom || ''}</td>
            <td>${filiere.code || ''}</td>
            <td>${filiere.departement || ''}</td>
            <td>${filiere.duree || ''}</td>
            <td class="actions-cell">
                <button class="btn-icon btn-edit" onclick="editFiliere(${filiere.id})" title="Modifier">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon btn-delete" onclick="deleteFiliere(${filiere.id})" title="Supprimer">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

/**
 * Ouvre le modal pour ajouter une filière
 */
function openModal() {
    currentFiliereId = null;
    document.getElementById('filiereForm').reset();
    document.getElementById('filiereId').value = '';
    document.getElementById('modalTitle').textContent = 'Ajouter une filière';
    document.getElementById('filiereModal').style.display = 'flex';
}

// Alias pour compatibilité
function openCreateModal() {
    openModal();
}

/**
 * Ferme le modal
 */
function closeModal() {
    document.getElementById('filiereModal').style.display = 'none';
    currentFiliereId = null;
}

/**
 * Édite une filière
 */
function editFiliere(id) {
    const filiere = Storage.getById('filieres', id);
    if (!filiere) return;
    
    currentFiliereId = id;
    document.getElementById('filiereId').value = id;
    document.getElementById('nom').value = filiere.nom || '';
    document.getElementById('code').value = filiere.code || '';
    document.getElementById('departement').value = filiere.departement || '';
    document.getElementById('duree').value = filiere.duree || '';
    document.getElementById('description').value = filiere.description || '';
    
    document.getElementById('modalTitle').textContent = 'Modifier la filière';
    document.getElementById('filiereModal').style.display = 'flex';
}

/**
 * Supprime une filière
 */
function deleteFiliere(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette filière ?')) return;
    
    if (Storage.delete('filieres', id)) {
        Utils.showNotification('Filière supprimée avec succès', 'success');
        loadFilieres();
    } else {
        Utils.showNotification('Erreur lors de la suppression', 'error');
    }
}

/**
 * Recherche dans les filières
 */
function searchFilieres() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filieres = Storage.getAll('filieres');
    
    const filtered = filieres.filter(f => 
        (f.nom && f.nom.toLowerCase().includes(searchTerm)) ||
        (f.code && f.code.toLowerCase().includes(searchTerm)) ||
        (f.departement && f.departement.toLowerCase().includes(searchTerm))
    );
    
    const tbody = document.querySelector('#filieresTable tbody');
    if (!tbody) return;
    
    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px;">
                    <p style="color: #64748b;">Aucun résultat trouvé</p>
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = filtered.map(filiere => `
        <tr>
            <td>${filiere.id}</td>
            <td>${filiere.nom || ''}</td>
            <td>${filiere.code || ''}</td>
            <td>${filiere.departement || ''}</td>
            <td>${filiere.duree || ''}</td>
            <td class="actions-cell">
                <button class="btn-icon btn-edit" onclick="editFiliere(${filiere.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon btn-delete" onclick="deleteFiliere(${filiere.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

/**
 * Exporte les filières en CSV
 */
function exportToCSV() {
    const filieres = Storage.getAll('filieres');
    
    if (filieres.length === 0) {
        Utils.showNotification('Aucune donnée à exporter', 'warning');
        return;
    }
    
    Utils.exportToCSV(filieres, 'filieres', [
        { key: 'id', label: 'ID' },
        { key: 'nom', label: 'Nom' },
        { key: 'code', label: 'Code' },
        { key: 'departement', label: 'Département' },
        { key: 'duree', label: 'Durée' },
        { key: 'description', label: 'Description' }
    ]);
}

/**
 * Gestion du formulaire
 */
document.addEventListener('DOMContentLoaded', () => {
    // Protéger la page
    if (typeof Router !== 'undefined') {
        Router.protectPage();
        Router.initUserInfo();
        Router.initMenuToggle();
    }
    
    // Charger les filières
    loadFilieres();
    
    // Appliquer les permissions après le chargement des données
    if (typeof RoleManager !== 'undefined') {
        RoleManager.applyPermissions();
    }
    
    // Gérer la soumission du formulaire
    const form = document.getElementById('filiereForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const data = {
                nom: document.getElementById('nom').value.trim(),
                code: document.getElementById('code').value.trim(),
                departement: document.getElementById('departement').value.trim(),
                duree: parseInt(document.getElementById('duree').value),
                description: document.getElementById('description').value.trim()
            };
            
            if (currentFiliereId) {
                // Modification
                if (Storage.update('filieres', currentFiliereId, data)) {
                    Utils.showNotification('Filière modifiée avec succès', 'success');
                    closeModal();
                    loadFilieres();
                }
            } else {
                // Ajout
                Storage.add('filieres', data);
                Utils.showNotification('Filière ajoutée avec succès', 'success');
                closeModal();
                loadFilieres();
            }
        });
    }
    
    // Gérer la recherche
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', Utils.debounce(searchFilieres, 300));
    }
    
    // Fermer le modal en cliquant à l'extérieur
    window.onclick = (event) => {
        const modal = document.getElementById('filiereModal');
        if (event.target === modal) {
            closeModal();
        }
    };
});
