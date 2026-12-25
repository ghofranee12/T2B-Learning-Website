import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessagesService } from '../services/messages';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  nom: string = '';
  email: string = '';
  telephone: string = '';
  sujet: string = 'Choisir un sujet';
  message: string = '';
  sent: boolean = false;
  error: boolean = false;

  constructor(private messagesService: MessagesService) {}

async envoyerMessage(event: Event) {
  event.preventDefault();
  
  if (this.nom && this.email && this.message && this.sujet) {
    const response = await fetch('http://localhost/api/messages.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nom: this.nom,
        email: this.email,
        telephone: this.telephone,
        sujet: this.sujet,
        message: this.message
      })
    });
    
    this.sent = true;
    this.error = false;
    this.nom = '';
    this.email = '';
    this.telephone = '';
    this.sujet = '';
    this.message = '';
  } else {
    this.error = true;
  }
}

  resetForm() {
    this.sent = false;
    this.error = false;
  }
}