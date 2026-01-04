// ========================================
// CLASSES.JS - Gestion des Classes
// ========================================

let currentClasseId = null;

function loadClasses() {
    const classes = Storage.getAll('classes');
    const tbody = document.querySelector('#classesTable tbody');
    
    if (!tbody) return;
    
    if (classes.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 40px;">
            <i class="fas fa-inbox" style="font-size: 48px; color: #94a3b8;"></i>
            <p style="color: #64748b;">Aucune classe trouvée</p></td></tr>`;
        return;
    }
    
    tbody.innerHTML = classes.map(classe => `
        <tr>
            <td>${classe.id}</td>
            <td>${classe.nom || ''}</td>
            <td>${classe.niveau || ''}</td>
            <td>${classe.filiere || 'N/A'}</td>
            <td>${classe.capacite || 0}</td>
            <td>${classe.effectif || 0}</td>
            <td class="actions-cell">
                <button class="btn-icon btn-edit" onclick="editClasse(${classe.id})"><i class="fas fa-edit"></i></button>
                <button class="btn-icon btn-delete" onclick="deleteClasse(${classe.id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function loadFiliereSelect() {
    const filieres = Storage.getAll('filieres');
    const select = document.getElementById('filiere');
    if (!select) return;
    select.innerHTML = '<option value="">-- Sélectionner --</option>' +
        filieres.map(f => `<option value="${f.id}">${f.nom}</option>`).join('');
}

function openModal() {
    currentClasseId = null;
    document.getElementById('classeForm').reset();
    document.getElementById('classeId').value = '';
    document.getElementById('modalTitle').textContent = 'Ajouter une classe';
    loadFiliereSelect();
    document.getElementById('classeModal').style.display = 'flex';
}

function openCreateModal() {
    openModal();
}

function closeModal() {
    document.getElementById('classeModal').style.display = 'none';
    currentClasseId = null;
}

function editClasse(id) {
    const classe = Storage.getById('classes', id);
    if (!classe) return;
    
    currentClasseId = id;
    document.getElementById('classeId').value = id;
    document.getElementById('nom').value = classe.nom || '';
    document.getElementById('niveau').value = classe.niveau || '';
    document.getElementById('capacite').value = classe.capacite || '';
    document.getElementById('salle').value = classe.salle || '';
    
    loadFiliereSelect();
    if (classe.filiereId) {
        document.getElementById('filiere').value = classe.filiereId;
    }
    
    document.getElementById('modalTitle').textContent = 'Modifier la classe';
    document.getElementById('classeModal').style.display = 'flex';
}

function deleteClasse(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette classe ?')) return;
    
    if (Storage.delete('classes', id)) {
        Utils.showNotification('Classe supprimée avec succès', 'success');
        loadClasses();
    }
}

function searchClasses() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const classes = Storage.getAll('classes');
    const filtered = classes.filter(c => 
        (c.nom && c.nom.toLowerCase().includes(searchTerm)) ||
        (c.filiere && c.filiere.toLowerCase().includes(searchTerm))
    );
    
    const tbody = document.querySelector('#classesTable tbody');
    if (!tbody) return;
    
    tbody.innerHTML = filtered.length === 0 
        ? `<tr><td colspan="7" style="text-align: center;">Aucun résultat</td></tr>`
        : filtered.map(classe => `
            <tr>
                <td>${classe.id}</td>
                <td>${classe.nom || ''}</td>
                <td>${classe.niveau || ''}</td>
                <td>${classe.filiere || 'N/A'}</td>
                <td>${classe.capacite || 0}</td>
                <td>${classe.effectif || 0}</td>
                <td class="actions-cell">
                    <button class="btn-icon btn-edit" onclick="editClasse(${classe.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-icon btn-delete" onclick="deleteClasse(${classe.id})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
}

function exportToCSV() {
    const classes = Storage.getAll('classes');
    if (classes.length === 0) {
        Utils.showNotification('Aucune donnée à exporter', 'warning');
        return;
    }
    Utils.exportToCSV(classes, 'classes', [
        { key: 'id', label: 'ID' },
        { key: 'nom', label: 'Nom' },
        { key: 'niveau', label: 'Niveau' },
        { key: 'filiere', label: 'Filière' },
        { key: 'capacite', label: 'Capacité' },
        { key: 'effectif', label: 'Effectif' },
        { key: 'salle', label: 'Salle' }
    ]);
}

document.addEventListener('DOMContentLoaded', () => {
    if (typeof Router !== 'undefined') {
        Router.protectPage();
        Router.initUserInfo();
        Router.initMenuToggle();
    }
    
    loadClasses();
    
    // Appliquer les permissions après le chargement des données
    if (typeof RoleManager !== 'undefined') {
        RoleManager.applyPermissions();
    }
    
    const form = document.getElementById('classeForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const filiereId = parseInt(document.getElementById('filiere').value);
            const filieres = Storage.getAll('filieres');
            const filiere = filieres.find(f => f.id === filiereId);
            
            const data = {
                nom: document.getElementById('nom').value.trim(),
                niveau: document.getElementById('niveau').value,
                filiereId: filiereId,
                filiere: filiere ? filiere.nom : '',
                capacite: parseInt(document.getElementById('capacite').value),
                effectif: 0,
                salle: document.getElementById('salle').value.trim()
            };
            
            if (currentClasseId) {
                if (Storage.update('classes', currentClasseId, data)) {
                    Utils.showNotification('Classe modifiée avec succès', 'success');
                    closeModal();
                    loadClasses();
                }
            } else {
                Storage.add('classes', data);
                Utils.showNotification('Classe ajoutée avec succès', 'success');
                closeModal();
                loadClasses();
            }
        });
    }
    
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', Utils.debounce(searchClasses, 300));
    }
    
    window.onclick = (event) => {
        const modal = document.getElementById('classeModal');
        if (event.target === modal) closeModal();
    };
});
