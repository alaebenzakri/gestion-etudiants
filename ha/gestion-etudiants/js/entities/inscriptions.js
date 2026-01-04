// ========================================
// INSCRIPTIONS.JS - Gestion des Inscriptions
// ========================================

let currentInscriptionId = null;

function loadInscriptions() {
    const inscriptions = Storage.getAll('inscriptions');
    const tbody = document.querySelector('#inscriptionsTable tbody');
    
    if (!tbody) return;
    
    if (inscriptions.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 40px;">
            <i class="fas fa-inbox" style="font-size: 48px; color: #94a3b8;"></i>
            <p style="color: #64748b;">Aucune inscription trouvée</p></td></tr>`;
        return;
    }
    
    tbody.innerHTML = inscriptions.map(insc => `
        <tr>
            <td>${insc.id}</td>
            <td>${insc.etudiant || 'N/A'}</td>
            <td>${insc.filiere || 'N/A'}</td>
            <td>${insc.classe || 'N/A'}</td>
            <td>${insc.dateInscription ? Utils.formatDateShort(insc.dateInscription) : ''}</td>
            <td><span class="badge badge-${insc.statut === 'En cours' ? 'success' : 'warning'}">${insc.statut || 'En cours'}</span></td>
            <td class="actions-cell">
                <button class="btn-icon btn-edit" onclick="editInscription(${insc.id})"><i class="fas fa-edit"></i></button>
                <button class="btn-icon btn-delete" onclick="deleteInscription(${insc.id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function loadEtudiantSelect() {
    const etudiants = Storage.getAll('etudiants');
    const select = document.getElementById('etudiant');
    if (!select) return;
    select.innerHTML = '<option value="">-- Sélectionner --</option>' +
        etudiants.map(e => `<option value="${e.id}">${e.prenom} ${e.nom}</option>`).join('');
}

function loadFiliereSelect() {
    const filieres = Storage.getAll('filieres');
    const select = document.getElementById('filiere');
    if (!select) return;
    select.innerHTML = '<option value="">-- Sélectionner --</option>' +
        filieres.map(f => `<option value="${f.id}">${f.nom}</option>`).join('');
}

function loadClasseSelect(filiereId = null) {
    const classes = Storage.getAll('classes');
    const select = document.getElementById('classe');
    if (!select) return;
    
    let filteredClasses = filiereId 
        ? classes.filter(c => c.filiereId == filiereId)
        : classes;
    
    select.innerHTML = '<option value="">-- Sélectionner --</option>' +
        filteredClasses.map(c => `<option value="${c.id}">${c.nom}</option>`).join('');
}

function openModal() {
    currentInscriptionId = null;
    document.getElementById('inscriptionForm').reset();
    document.getElementById('inscriptionId').value = '';
    document.getElementById('modalTitle').textContent = 'Ajouter une inscription';
    loadEtudiantSelect();
    loadFiliereSelect();
    loadClasseSelect();
    document.getElementById('inscriptionModal').style.display = 'flex';
}

function openCreateModal() {
    openModal();
}

function closeModal() {
    document.getElementById('inscriptionModal').style.display = 'none';
    currentInscriptionId = null;
}

function editInscription(id) {
    const insc = Storage.getById('inscriptions', id);
    if (!insc) return;
    
    currentInscriptionId = id;
    document.getElementById('inscriptionId').value = id;
    
    loadEtudiantSelect();
    loadFiliereSelect();
    
    if (insc.etudiantId) document.getElementById('etudiant').value = insc.etudiantId;
    if (insc.filiereId) {
        document.getElementById('filiere').value = insc.filiereId;
        loadClasseSelect(insc.filiereId);
        setTimeout(() => {
            if (insc.classeId) document.getElementById('classe').value = insc.classeId;
        }, 100);
    }
    
    document.getElementById('dateInscription').value = insc.dateInscription || '';
    document.getElementById('anneeUniversitaire').value = insc.anneeUniversitaire || '';
    document.getElementById('statut').value = insc.statut || 'En cours';
    
    document.getElementById('modalTitle').textContent = 'Modifier l\'inscription';
    document.getElementById('inscriptionModal').style.display = 'flex';
}

function deleteInscription(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette inscription ?')) return;
    
    if (Storage.delete('inscriptions', id)) {
        Utils.showNotification('Inscription supprimée avec succès', 'success');
        loadInscriptions();
    }
}

function searchInscriptions() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const inscriptions = Storage.getAll('inscriptions');
    const filtered = inscriptions.filter(i => 
        (i.etudiant && i.etudiant.toLowerCase().includes(searchTerm)) ||
        (i.filiere && i.filiere.toLowerCase().includes(searchTerm))
    );
    
    const tbody = document.querySelector('#inscriptionsTable tbody');
    if (!tbody) return;
    
    tbody.innerHTML = filtered.length === 0 
        ? `<tr><td colspan="7" style="text-align: center;">Aucun résultat</td></tr>`
        : filtered.map(insc => `
            <tr>
                <td>${insc.id}</td>
                <td>${insc.etudiant || 'N/A'}</td>
                <td>${insc.filiere || 'N/A'}</td>
                <td>${insc.classe || 'N/A'}</td>
                <td>${insc.dateInscription ? Utils.formatDateShort(insc.dateInscription) : ''}</td>
                <td><span class="badge badge-${insc.statut === 'En cours' ? 'success' : 'warning'}">${insc.statut || 'En cours'}</span></td>
                <td class="actions-cell">
                    <button class="btn-icon btn-edit" onclick="editInscription(${insc.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-icon btn-delete" onclick="deleteInscription(${insc.id})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
}

function exportToCSV() {
    const inscriptions = Storage.getAll('inscriptions');
    if (inscriptions.length === 0) {
        Utils.showNotification('Aucune donnée à exporter', 'warning');
        return;
    }
    Utils.exportToCSV(inscriptions, 'inscriptions', [
        { key: 'id', label: 'ID' },
        { key: 'etudiant', label: 'Étudiant' },
        { key: 'filiere', label: 'Filière' },
        { key: 'classe', label: 'Classe' },
        { key: 'dateInscription', label: 'Date Inscription' },
        { key: 'anneeUniversitaire', label: 'Année Universitaire' },
        { key: 'statut', label: 'Statut' }
    ]);
}

document.addEventListener('DOMContentLoaded', () => {
    if (typeof Router !== 'undefined') {
        Router.protectPage();
        Router.initUserInfo();
        Router.initMenuToggle();
    }
    
    loadInscriptions();
    
    // Appliquer les permissions après le chargement des données
    if (typeof RoleManager !== 'undefined') {
        RoleManager.applyPermissions();
    }
    
    const filiereSelect = document.getElementById('filiere');
    if (filiereSelect) {
        filiereSelect.addEventListener('change', (e) => {
            loadClasseSelect(e.target.value);
        });
    }
    
    const form = document.getElementById('inscriptionForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const etudiantId = parseInt(document.getElementById('etudiant').value);
            const filiereId = parseInt(document.getElementById('filiere').value);
            const classeId = parseInt(document.getElementById('classe').value);
            
            const etudiants = Storage.getAll('etudiants');
            const filieres = Storage.getAll('filieres');
            const classes = Storage.getAll('classes');
            
            const etudiant = etudiants.find(e => e.id === etudiantId);
            const filiere = filieres.find(f => f.id === filiereId);
            const classe = classes.find(c => c.id === classeId);
            
            const data = {
                etudiantId: etudiantId,
                etudiant: etudiant ? `${etudiant.prenom} ${etudiant.nom}` : '',
                filiereId: filiereId,
                filiere: filiere ? filiere.nom : '',
                classeId: classeId,
                classe: classe ? classe.nom : '',
                dateInscription: document.getElementById('dateInscription').value,
                anneeUniversitaire: document.getElementById('anneeUniversitaire').value,
                statut: document.getElementById('statut').value
            };
            
            if (currentInscriptionId) {
                if (Storage.update('inscriptions', currentInscriptionId, data)) {
                    Utils.showNotification('Inscription modifiée avec succès', 'success');
                    closeModal();
                    loadInscriptions();
                }
            } else {
                Storage.add('inscriptions', data);
                Utils.showNotification('Inscription ajoutée avec succès', 'success');
                closeModal();
                loadInscriptions();
            }
        });
    }
    
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', Utils.debounce(searchInscriptions, 300));
    }
    
    window.onclick = (event) => {
        const modal = document.getElementById('inscriptionModal');
        if (event.target === modal) closeModal();
    };
});
