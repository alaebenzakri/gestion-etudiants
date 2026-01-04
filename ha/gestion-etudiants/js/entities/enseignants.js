// ========================================
// ENSEIGNANTS.JS - Gestion des Enseignants
// ========================================

let currentEnseignantId = null;

function loadEnseignants() {
    const enseignants = Storage.getAll('enseignants');
    const tbody = document.querySelector('#enseignantsTable tbody');
    
    if (!tbody) return;
    
    if (enseignants.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 40px;">
            <i class="fas fa-inbox" style="font-size: 48px; color: #94a3b8;"></i>
            <p style="color: #64748b;">Aucun enseignant trouvé</p></td></tr>`;
        return;
    }
    
    tbody.innerHTML = enseignants.map(ens => `
        <tr>
            <td>${ens.id}</td>
            <td>${ens.nom || ''}</td>
            <td>${ens.prenom || ''}</td>
            <td>${ens.email || ''}</td>
            <td>${ens.departement || ''}</td>
            <td>${ens.specialite || ''}</td>
            <td class="actions-cell">
                <button class="btn-icon btn-edit" onclick="editEnseignant(${ens.id})"><i class="fas fa-edit"></i></button>
                <button class="btn-icon btn-delete" onclick="deleteEnseignant(${ens.id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function openModal() {
    currentEnseignantId = null;
    document.getElementById('enseignantForm').reset();
    document.getElementById('enseignantId').value = '';
    document.getElementById('modalTitle').textContent = 'Ajouter un enseignant';
    document.getElementById('enseignantModal').style.display = 'flex';
}

function openCreateModal() {
    openModal();
}

function closeModal() {
    document.getElementById('enseignantModal').style.display = 'none';
    currentEnseignantId = null;
}

function editEnseignant(id) {
    const ens = Storage.getById('enseignants', id);
    if (!ens) return;
    
    currentEnseignantId = id;
    document.getElementById('enseignantId').value = id;
    document.getElementById('nom').value = ens.nom || '';
    document.getElementById('prenom').value = ens.prenom || '';
    document.getElementById('email').value = ens.email || '';
    document.getElementById('telephone').value = ens.telephone || '';
    document.getElementById('departement').value = ens.departement || '';
    document.getElementById('specialite').value = ens.specialite || '';
    document.getElementById('grade').value = ens.grade || '';
    document.getElementById('dateRecrutement').value = ens.dateRecrutement || '';
    
    document.getElementById('modalTitle').textContent = 'Modifier l\'enseignant';
    document.getElementById('enseignantModal').style.display = 'flex';
}

function deleteEnseignant(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet enseignant ?')) return;
    
    if (Storage.delete('enseignants', id)) {
        Utils.showNotification('Enseignant supprimé avec succès', 'success');
        loadEnseignants();
    }
}

function searchEnseignants() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const enseignants = Storage.getAll('enseignants');
    const filtered = enseignants.filter(e => 
        (e.nom && e.nom.toLowerCase().includes(searchTerm)) ||
        (e.prenom && e.prenom.toLowerCase().includes(searchTerm)) ||
        (e.departement && e.departement.toLowerCase().includes(searchTerm))
    );
    
    const tbody = document.querySelector('#enseignantsTable tbody');
    if (!tbody) return;
    
    tbody.innerHTML = filtered.length === 0 
        ? `<tr><td colspan="7" style="text-align: center;">Aucun résultat</td></tr>`
        : filtered.map(ens => `
            <tr>
                <td>${ens.id}</td>
                <td>${ens.nom || ''}</td>
                <td>${ens.prenom || ''}</td>
                <td>${ens.email || ''}</td>
                <td>${ens.departement || ''}</td>
                <td>${ens.specialite || ''}</td>
                <td class="actions-cell">
                    <button class="btn-icon btn-edit" onclick="editEnseignant(${ens.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-icon btn-delete" onclick="deleteEnseignant(${ens.id})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
}

function exportToCSV() {
    const enseignants = Storage.getAll('enseignants');
    if (enseignants.length === 0) {
        Utils.showNotification('Aucune donnée à exporter', 'warning');
        return;
    }
    Utils.exportToCSV(enseignants, 'enseignants', [
        { key: 'id', label: 'ID' },
        { key: 'nom', label: 'Nom' },
        { key: 'prenom', label: 'Prénom' },
        { key: 'email', label: 'Email' },
        { key: 'telephone', label: 'Téléphone' },
        { key: 'departement', label: 'Département' },
        { key: 'specialite', label: 'Spécialité' },
        { key: 'grade', label: 'Grade' },
        { key: 'dateRecrutement', label: 'Date Recrutement' }
    ]);
}

document.addEventListener('DOMContentLoaded', () => {
    if (typeof Router !== 'undefined') {
        Router.protectPage();
        Router.initUserInfo();
        Router.initMenuToggle();
    }
    
    loadEnseignants();
    
    // Appliquer les permissions après le chargement des données
    if (typeof RoleManager !== 'undefined') {
        RoleManager.applyPermissions();
    }
    
    const form = document.getElementById('enseignantForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const data = {
                nom: document.getElementById('nom').value.trim().toUpperCase(),
                prenom: document.getElementById('prenom').value.trim(),
                email: document.getElementById('email').value.trim(),
                telephone: document.getElementById('telephone').value.trim(),
                departement: document.getElementById('departement').value.trim(),
                specialite: document.getElementById('specialite').value.trim(),
                grade: document.getElementById('grade').value,
                dateRecrutement: document.getElementById('dateRecrutement').value
            };
            
            if (currentEnseignantId) {
                if (Storage.update('enseignants', currentEnseignantId, data)) {
                    Utils.showNotification('Enseignant modifié avec succès', 'success');
                    closeModal();
                    loadEnseignants();
                }
            } else {
                Storage.add('enseignants', data);
                Utils.showNotification('Enseignant ajouté avec succès', 'success');
                closeModal();
                loadEnseignants();
            }
        });
    }
    
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', Utils.debounce(searchEnseignants, 300));
    }
    
    window.onclick = (event) => {
        const modal = document.getElementById('enseignantModal');
        if (event.target === modal) closeModal();
    };
});
