// ========================================
// ETUDIANTS.JS - Gestion des Étudiants
// ========================================

let currentEtudiantId = null;

/**
 * Charge et affiche tous les étudiants
 */
function loadEtudiants() {
    const etudiants = Storage.getAll('etudiants');
    const tbody = document.querySelector('#etudiantsTableBody');
    
    if (!tbody) return;
    
    if (etudiants.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 40px;">
                    <i class="fas fa-inbox" style="font-size: 48px; color: #94a3b8; margin-bottom: 16px;"></i>
                    <p style="color: #64748b; font-size: 16px;" data-i18n="common.noData">Aucun étudiant trouvé</p>
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = etudiants.map(etudiant => `
        <tr>
            <td>${etudiant.id}</td>
            <td>${etudiant.nom || ''}</td>
            <td>${etudiant.prenom || ''}</td>
            <td>${etudiant.email || ''}</td>
            <td>${etudiant.filiere || 'N/A'}</td>
            <td>${etudiant.classe || 'N/A'}</td>
            <td class="actions-cell">
                <button class="btn-icon btn-view" onclick="viewEtudiant(${etudiant.id})" title="Voir">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-icon btn-edit" onclick="editEtudiant(${etudiant.id})" title="Modifier">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon btn-delete" onclick="deleteEtudiant(${etudiant.id})" title="Supprimer">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

/**
 * Charge les filières dans le select
 */
function loadFiliereSelect() {
    const filieres = Storage.getAll('filieres');
    const select = document.getElementById('filiere');
    
    if (!select) return;
    
    select.innerHTML = '<option value="">-- Sélectionner --</option>' +
        filieres.map(f => `<option value="${f.id}">${f.nom}</option>`).join('');
}

/**
 * Charge les classes dans le select en fonction de la filière
 */
function loadClasseSelect(filiereId = null) {
    const classes = Storage.getAll('classes');
    const select = document.getElementById('classe');
    
    if (!select) return;
    
    let filteredClasses = classes;
    if (filiereId) {
        filteredClasses = classes.filter(c => c.filiereId == filiereId);
    }
    
    select.innerHTML = '<option value="">-- Sélectionner --</option>' +
        filteredClasses.map(c => `<option value="${c.id}">${c.nom}</option>`).join('');
}

/**
 * Ouvre le modal pour ajouter un étudiant
 */
function openModal() {
    currentEtudiantId = null;
    document.getElementById('etudiantForm').reset();
    document.getElementById('etudiantId').value = '';
    document.getElementById('modalTitle').textContent = 'Ajouter un étudiant';
    loadFiliereSelect();
    loadClasseSelect();
    document.getElementById('etudiantModal').style.display = 'flex';
}

// Alias pour compatibilité
function openCreateModal() {
    openModal();
}

/**
 * Ferme le modal
 */
function closeModal() {
    document.getElementById('etudiantModal').style.display = 'none';
    currentEtudiantId = null;
}

/**
 * Ferme le modal de détails
 */
function closeDetailsModal() {
    document.getElementById('detailsModal').style.display = 'none';
}

/**
 * Affiche les détails d'un étudiant
 */
function viewEtudiant(id) {
    const etudiant = Storage.getById('etudiants', id);
    if (!etudiant) return;
    
    const detailsContent = document.getElementById('detailsContent');
    
    detailsContent.innerHTML = `
        <div class="details-grid">
            <div class="detail-item">
                <strong>ID:</strong>
                <span>${etudiant.id}</span>
            </div>
            <div class="detail-item">
                <strong>Nom:</strong>
                <span>${etudiant.nom || ''}</span>
            </div>
            <div class="detail-item">
                <strong>Prénom:</strong>
                <span>${etudiant.prenom || ''}</span>
            </div>
            <div class="detail-item">
                <strong>Email:</strong>
                <span>${etudiant.email || ''}</span>
            </div>
            <div class="detail-item">
                <strong>Téléphone:</strong>
                <span>${etudiant.telephone || ''}</span>
            </div>
            <div class="detail-item">
                <strong>Date de naissance:</strong>
                <span>${etudiant.dateNaissance ? Utils.formatDate(etudiant.dateNaissance) : 'N/A'}</span>
            </div>
            <div class="detail-item">
                <strong>Genre:</strong>
                <span>${etudiant.genre === 'M' ? 'Masculin' : 'Féminin'}</span>
            </div>
            <div class="detail-item">
                <strong>Filière:</strong>
                <span>${etudiant.filiere || 'N/A'}</span>
            </div>
            <div class="detail-item">
                <strong>Classe:</strong>
                <span>${etudiant.classe || 'N/A'}</span>
            </div>
            <div class="detail-item full-width">
                <strong>Adresse:</strong>
                <span>${etudiant.adresse || 'N/A'}</span>
            </div>
        </div>
    `;
    
    document.getElementById('detailsModal').style.display = 'flex';
}

/**
 * Édite un étudiant
 */
function editEtudiant(id) {
    const etudiant = Storage.getById('etudiants', id);
    if (!etudiant) return;
    
    currentEtudiantId = id;
    document.getElementById('etudiantId').value = id;
    document.getElementById('nom').value = etudiant.nom || '';
    document.getElementById('prenom').value = etudiant.prenom || '';
    document.getElementById('email').value = etudiant.email || '';
    document.getElementById('telephone').value = etudiant.telephone || '';
    document.getElementById('dateNaissance').value = etudiant.dateNaissance || '';
    document.getElementById('genre').value = etudiant.genre || '';
    document.getElementById('adresse').value = etudiant.adresse || '';
    
    loadFiliereSelect();
    if (etudiant.filiereId) {
        document.getElementById('filiere').value = etudiant.filiereId;
        loadClasseSelect(etudiant.filiereId);
        if (etudiant.classeId) {
            setTimeout(() => {
                document.getElementById('classe').value = etudiant.classeId;
            }, 100);
        }
    }
    
    document.getElementById('modalTitle').textContent = 'Modifier l\'étudiant';
    document.getElementById('etudiantModal').style.display = 'flex';
}

/**
 * Édite depuis le modal de détails
 */
function editFromDetails() {
    const modal = document.getElementById('detailsModal');
    const detailsContent = document.getElementById('detailsContent');
    const idElement = detailsContent.querySelector('.detail-item span');
    
    if (idElement) {
        const id = parseInt(idElement.textContent);
        closeDetailsModal();
        editEtudiant(id);
    }
}

/**
 * Supprime un étudiant
 */
function deleteEtudiant(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet étudiant ?')) return;
    
    if (Storage.delete('etudiants', id)) {
        Utils.showNotification('Étudiant supprimé avec succès', 'success');
        loadEtudiants();
    } else {
        Utils.showNotification('Erreur lors de la suppression', 'error');
    }
}

/**
 * Recherche dans les étudiants
 */
function searchEtudiants() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const etudiants = Storage.getAll('etudiants');
    
    const filtered = etudiants.filter(e => 
        (e.nom && e.nom.toLowerCase().includes(searchTerm)) ||
        (e.prenom && e.prenom.toLowerCase().includes(searchTerm)) ||
        (e.email && e.email.toLowerCase().includes(searchTerm)) ||
        (e.filiere && e.filiere.toLowerCase().includes(searchTerm))
    );
    
    const tbody = document.querySelector('#etudiantsTableBody');
    if (!tbody) return;
    
    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 40px;">
                    <p style="color: #64748b;">Aucun résultat trouvé</p>
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = filtered.map(etudiant => `
        <tr>
            <td>${etudiant.id}</td>
            <td>${etudiant.nom || ''}</td>
            <td>${etudiant.prenom || ''}</td>
            <td>${etudiant.email || ''}</td>
            <td>${etudiant.filiere || 'N/A'}</td>
            <td>${etudiant.classe || 'N/A'}</td>
            <td class="actions-cell">
                <button class="btn-icon btn-view" onclick="viewEtudiant(${etudiant.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-icon btn-edit" onclick="editEtudiant(${etudiant.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon btn-delete" onclick="deleteEtudiant(${etudiant.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

/**
 * Exporte les étudiants en CSV
 */
function exportToCSV() {
    const etudiants = Storage.getAll('etudiants');
    
    if (etudiants.length === 0) {
        Utils.showNotification('Aucune donnée à exporter', 'warning');
        return;
    }
    
    Utils.exportToCSV(etudiants, 'etudiants', [
        { key: 'id', label: 'ID' },
        { key: 'nom', label: 'Nom' },
        { key: 'prenom', label: 'Prénom' },
        { key: 'email', label: 'Email' },
        { key: 'telephone', label: 'Téléphone' },
        { key: 'dateNaissance', label: 'Date de naissance' },
        { key: 'genre', label: 'Genre' },
        { key: 'filiere', label: 'Filière' },
        { key: 'classe', label: 'Classe' },
        { key: 'adresse', label: 'Adresse' }
    ]);
}

/**
 * Export PDF (placeholder)
 */
function exportToPDF() {
    Utils.showNotification('Fonctionnalité à venir', 'info');
}

/**
 * Initialisation
 */
document.addEventListener('DOMContentLoaded', () => {
    // Protéger la page
    if (typeof Router !== 'undefined') {
        Router.protectPage();
        Router.initUserInfo();
        Router.initMenuToggle();
    }
    
    // Charger les étudiants
    loadEtudiants();
    
    // Appliquer les permissions après le chargement des données
    if (typeof RoleManager !== 'undefined') {
        RoleManager.applyPermissions();
    }
    
    // Gérer le changement de filière
    const filiereSelect = document.getElementById('filiere');
    if (filiereSelect) {
        filiereSelect.addEventListener('change', (e) => {
            loadClasseSelect(e.target.value);
        });
    }
    
    // Gérer la soumission du formulaire
    const form = document.getElementById('etudiantForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const filiereId = parseInt(document.getElementById('filiere').value);
            const classeId = parseInt(document.getElementById('classe').value);
            
            const filieres = Storage.getAll('filieres');
            const classes = Storage.getAll('classes');
            
            const filiere = filieres.find(f => f.id === filiereId);
            const classe = classes.find(c => c.id === classeId);
            
            const data = {
                nom: document.getElementById('nom').value.trim().toUpperCase(),
                prenom: document.getElementById('prenom').value.trim(),
                email: document.getElementById('email').value.trim(),
                telephone: document.getElementById('telephone').value.trim(),
                dateNaissance: document.getElementById('dateNaissance').value,
                genre: document.getElementById('genre').value,
                filiereId: filiereId,
                filiere: filiere ? filiere.nom : '',
                classeId: classeId,
                classe: classe ? classe.nom : '',
                adresse: document.getElementById('adresse').value.trim()
            };
            
            if (currentEtudiantId) {
                // Modification
                if (Storage.update('etudiants', currentEtudiantId, data)) {
                    Utils.showNotification('Étudiant modifié avec succès', 'success');
                    closeModal();
                    loadEtudiants();
                }
            } else {
                // Ajout
                Storage.add('etudiants', data);
                Utils.showNotification('Étudiant ajouté avec succès', 'success');
                closeModal();
                loadEtudiants();
            }
        });
    }
    
    // Gérer la recherche
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', Utils.debounce(searchEtudiants, 300));
    }
    
    // Fermer les modals en cliquant à l'extérieur
    window.onclick = (event) => {
        const modal1 = document.getElementById('etudiantModal');
        const modal2 = document.getElementById('detailsModal');
        if (event.target === modal1) closeModal();
        if (event.target === modal2) closeDetailsModal();
    };
});
