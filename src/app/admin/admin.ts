import { Message } from './../services/messages';
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor, DatePipe } from '@angular/common';
import { MessagesService} from '../services/messages';
import { FormationsService } from '../services/formations';
import { CatalogueService } from '../services/catalogue';
import { ActualitesService } from '../services/actualites';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [FormsModule, NgIf, NgFor, DatePipe],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {
  username = '';
  password = '';
  errorMessage = '';
  isLoggedIn = false;
  showPassword = false;

  activeSection = 'dashboard';
  
  messages: Message[] = [];
  selectedMessage: Message | null = null;
  replyText = '';

  formations: any[] = [];
  editingFormation: any = null;
  formationForm: any = { titre: '', categorie: 'langues', description: '', niveau: '', duree: '', populaire: false, image: '' };
  showFormationForm = false;
  savingFormation = false;

  catalogue: any[] = [];
  editingCatalogue: any = null;
  catalogueForm: any = { titre: '', type: 'Langues', description: '', duree: '', niveau: '', image: '' };
  showCatalogueForm = false;
  savingCatalogue = false;

  actualites: any[] = [];
  editingActualite: any = null;
  actualiteForm: any = { titre: '', description: '', date: '', tag: 'Langues', featured: false };
  showActualiteForm = false;

  // Password & Username
  showPasswordForm = false;
  oldPassword = '';
  newPassword = '';
  confirmPassword = '';
  passwordMessage = '';
  showOldPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;

  oldUsername = '';
  newUsername = '';
  showUsernameForm = false;
  showIdPassword = false;

  constructor(
    private messagesService: MessagesService,
    private formationsService: FormationsService,
    private catalogueService: CatalogueService,
    private actualitesService: ActualitesService,
    private cdr: ChangeDetectorRef
  ) {}

async login() {
  const response = await fetch('http://localhost/api/admin.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'login', username: this.username, password: this.password })
  });
  const result = await response.json();
  
  if (result.success) {
    this.isLoggedIn = true;
    this.errorMessage = '';
    this.oldUsername = result.username || this.username;
    await this.loadData();
    // Force la détection de changements
    this.cdr.markForCheck();
    this.cdr.detectChanges();
  } else {
    this.errorMessage = 'Identifiant ou mot de passe incorrect.';
  }
}

  logout() {
    this.isLoggedIn = false;
    this.username = '';
    this.password = '';
    this.activeSection = 'dashboard';
    this.selectedMessage = null;
    this.showFormationForm = false;
    this.showCatalogueForm = false;
    this.showActualiteForm = false;
  }

  togglePassword() { this.showPassword = !this.showPassword; }

async loadData() {
  this.messages = await (await fetch('http://localhost/api/messages.php')).json();
  this.formations = await this.formationsService.getFormations();
  this.catalogue = await this.catalogueService.getItems();
  this.actualites = await this.actualitesService.getItems();
  this.formationsEntreprise = await (await fetch('http://localhost/api/formations_entreprise.php')).json();
  this.cdr.detectChanges();
}

  async showSection(section: string) {
    this.activeSection = section;
    this.selectedMessage = null;
    this.showFormationForm = false;
    this.showCatalogueForm = false;
    this.showActualiteForm = false;
    
    if (section === 'messages') this.messages = await(await fetch('http://localhost/api/messages.php')).json();
    if (section === 'formations') this.formations = await this.formationsService.getFormations();
    if (section === 'catalogue') this.catalogue = await this.catalogueService.getItems();
    if (section === 'actualites') this.actualites = await this.actualitesService.getItems();
    if (section === 'entreprise') this.formationsEntreprise = await (await fetch('http://localhost/api/formations_entreprise.php')).json();
    this.cdr.detectChanges();
  }

  clearAllData() { localStorage.clear(); alert('Données effacées.'); window.location.reload(); }

  // Messages
  openMessage(msg: Message) { this.selectedMessage = msg; this.replyText = msg.reponse; if (!msg.lu) { this.messagesService.markAsRead(msg.id); this.loadData(); } }
  async deleteMessage(id: number) {
  if (confirm('Supprimer ?')) {
    await fetch('http://localhost/api/messages.php?id=' + id, { method: 'DELETE' });
    this.messages = await (await fetch('http://localhost/api/messages.php')).json();
  }
}

async sendReply() {
  if (this.selectedMessage && this.replyText.trim()) {
    await fetch('http://localhost/api/messages.php?id=' + this.selectedMessage.id, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reponse: this.replyText })
    });
    this.selectedMessage = null;
    this.messages = await (await fetch('http://localhost/api/messages.php')).json();
  }
}
  getUnreadCount(): number { return this.messagesService.getUnreadCount(); }

  // Formations
  openNewFormation() { this.editingFormation = null; this.formationForm = { titre: '', categorie: 'langues', description: '', niveau: '', duree: '', populaire: false, image: '' }; this.showFormationForm = true; }
  openEditFormation(f: any) { this.editingFormation = f; this.formationForm = { ...f }; this.showFormationForm = true; }
  async saveFormation() { if (this.savingFormation) return; this.savingFormation = true; this.showFormationForm = false; try { if (this.editingFormation && this.editingFormation.id) await this.formationsService.updateFormation(this.editingFormation.id, this.formationForm); else await this.formationsService.addFormation(this.formationForm); this.editingFormation = null; this.formations = await this.formationsService.getFormations(); this.cdr.detectChanges(); } finally { this.savingFormation = false; } }
  cancelFormation() { this.showFormationForm = false; this.editingFormation = null; }
  async deleteFormation(id: any) { if (!id) return; if (confirm('Supprimer ?')) { await this.formationsService.deleteFormation(String(id)); this.formations = await this.formationsService.getFormations(); this.cdr.detectChanges(); } }
  onImageSelected(event: any) { const file = event.target.files[0]; if (file) { if (file.size > 5000000) { alert('Image trop grande.'); return; } const reader = new FileReader(); reader.onload = (e: any) => { this.formationForm.image = e.target.result; }; reader.readAsDataURL(file); } }

  // Catalogue
  openNewCatalogue() { this.editingCatalogue = null; this.catalogueForm = { titre: '', type: 'Langues', description: '', duree: '', niveau: '', image: '' }; this.showCatalogueForm = true; }
  openEditCatalogue(c: any) { this.editingCatalogue = c; this.catalogueForm = { ...c }; this.showCatalogueForm = true; }
  async saveCatalogue() { if (this.savingCatalogue) return; this.savingCatalogue = true; this.showCatalogueForm = false; try { if (this.editingCatalogue && this.editingCatalogue.id) await this.catalogueService.updateItem(this.editingCatalogue.id, this.catalogueForm); else await this.catalogueService.addItem(this.catalogueForm); this.editingCatalogue = null; this.catalogue = await this.catalogueService.getItems(); this.cdr.detectChanges(); } finally { this.savingCatalogue = false; } }
  cancelCatalogue() { this.showCatalogueForm = false; this.editingCatalogue = null; }
  async deleteCatalogue(id: any) { if (!id) return; if (confirm('Supprimer ?')) { await this.catalogueService.deleteItem(String(id)); this.catalogue = await this.catalogueService.getItems(); this.cdr.detectChanges(); } }
  onCatalogueImageSelected(event: any) { const file = event.target.files[0]; if (file) { if (file.size > 5000000) { alert('Image trop grande.'); return; } const reader = new FileReader(); reader.onload = (e: any) => { this.catalogueForm.image = e.target.result; }; reader.readAsDataURL(file); } }

  // Actualités
  openNewActualite() { this.editingActualite = null; this.actualiteForm = { titre: '', description: '', date: new Date().toISOString().split('T')[0], tag: 'Langues', featured: false }; this.showActualiteForm = true; }
  openEditActualite(a: any) { this.editingActualite = a; this.actualiteForm = { ...a }; this.showActualiteForm = true; }
  async saveActualite() { if (this.editingActualite && this.editingActualite.id) await this.actualitesService.updateItem(this.editingActualite.id, this.actualiteForm); else await this.actualitesService.addItem(this.actualiteForm); this.showActualiteForm = false; this.actualites = await this.actualitesService.getItems(); this.cdr.detectChanges(); }
  cancelActualite() { this.showActualiteForm = false; }
  async deleteActualite(id: any) { if (!id) return; if (confirm('Supprimer ?')) { await this.actualitesService.deleteItem(id); this.actualites = await this.actualitesService.getItems(); this.cdr.detectChanges(); } }

  // Password
  openPasswordForm() { this.showPasswordForm = true; this.oldPassword = ''; this.newPassword = ''; this.confirmPassword = ''; this.passwordMessage = ''; }
  cancelPasswordForm() { this.showPasswordForm = false; }

savingPassword = false;

async changePassword() {
  
  if (this.savingPassword) return;
  this.savingPassword = true;
  
  if (this.newPassword !== this.confirmPassword) { 
    this.passwordMessage = 'Les mots de passe ne correspondent pas.'; 
    this.savingPassword = false;
    return; 
  }
  if (this.newPassword.length < 6) { 
    this.passwordMessage = '6 caractères minimum.'; 
    this.savingPassword = false;
    return; 
  }
  
  const response = await fetch('http://localhost/api/admin.php', {
    method: 'POST',
    headers: { 
  'Content-Type': 'application/json',
  'X-API-Key': 'T2B_SECRET_KEY_2026'
},
    body: JSON.stringify({ action: 'changePassword', oldPassword: this.oldPassword, newPassword: this.newPassword })
  });
  const result = await response.json();
  this.passwordMessage = result.message;
  
  if (result.success) {
    this.oldPassword = '';
    this.newPassword = '';
    this.confirmPassword = '';
    setTimeout(() => { this.showPasswordForm = false; }, 1500);
  }
  this.savingPassword = false;
  this.cdr.detectChanges();
}

  // Username
  openUsernameForm() { this.showUsernameForm = true; this.oldUsername = this.oldUsername || 'admin'; this.newUsername = ''; this.password = ''; this.passwordMessage = ''; }
  cancelUsernameForm() { this.showUsernameForm = false; }

savingUsername = false;

async changeUsername() {
  if (this.savingUsername) return;
  this.savingUsername = true;
  
  if (!this.newUsername || !this.password) { 
    this.passwordMessage = 'Remplissez tous les champs.'; 
    this.savingUsername = false;
    return; 
  }
  
  const response = await fetch('http://localhost/api/admin.php', {
    method: 'POST',
    headers: { 
  'Content-Type': 'application/json',
  'X-API-Key': 'T2B_SECRET_KEY_2026'
},
    body: JSON.stringify({ action: 'changeUsername', newUsername: this.newUsername, password: this.password })
  });
  const result = await response.json();
  this.passwordMessage = result.message;
  
  if (result.success) {
    this.oldUsername = result.newUsername;
    this.username = result.newUsername;
    this.password = '';
    setTimeout(() => { this.showUsernameForm = false; }, 1500);
  }
  this.savingUsername = false;
  this.cdr.detectChanges();
}
formationsEntreprise: any[] = [];
editingFormationEntreprise: any = null;
formationEntrepriseForm: any = { titre: '', categorie: 'langues', description: '', niveau: '', duree: '', populaire: false, image: '' };
showFormationEntrepriseForm = false;
savingFormationEntreprise = false;
// Formations Entreprise
openNewFormationEntreprise() { this.editingFormationEntreprise = null; this.formationEntrepriseForm = { titre: '', categorie: 'langues', description: '', niveau: '', duree: '', populaire: false, image: '' }; this.showFormationEntrepriseForm = true; }
openEditFormationEntreprise(f: any) { this.editingFormationEntreprise = f; this.formationEntrepriseForm = { ...f }; this.showFormationEntrepriseForm = true; }

async saveFormationEntreprise() {
  if (this.savingFormationEntreprise) return;
  this.savingFormationEntreprise = true; this.showFormationEntrepriseForm = false;
  try {
    if (this.editingFormationEntreprise && this.editingFormationEntreprise.id) {
      await fetch(`http://localhost/api/formations_entreprise.php?id=${this.editingFormationEntreprise.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(this.formationEntrepriseForm) });
    } else {
      await fetch('http://localhost/api/formations_entreprise.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(this.formationEntrepriseForm) });
    }
    this.editingFormationEntreprise = null;
    this.formationsEntreprise = await (await fetch('http://localhost/api/formations_entreprise.php')).json();
    this.cdr.detectChanges();
  } finally { this.savingFormationEntreprise = false; }
}

cancelFormationEntreprise() { this.showFormationEntrepriseForm = false; this.editingFormationEntreprise = null; }

async deleteFormationEntreprise(id: any) {
  if (!id) return;
  if (confirm('Supprimer ?')) {
    await fetch(`http://localhost/api/formations_entreprise.php?id=${id}`, { method: 'DELETE' });
    this.formationsEntreprise = await (await fetch('http://localhost/api/formations_entreprise.php')).json();
    this.cdr.detectChanges();
  }
}
}