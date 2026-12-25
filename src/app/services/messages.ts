import { Injectable } from '@angular/core';

export interface Message {
  id: number;
  nom: string;
  email: string;
  telephone: string;
  sujet: string;
  message: string;
  date: Date;
  lu: boolean;
  reponse: string;
}

@Injectable({ providedIn: 'root' })
export class MessagesService {
  
  private messages: Message[] = [];
  private storageKey = 't2b_messages';

  constructor() {
    this.loadMessages();
  }

  getMessages(): Message[] {
    return [...this.messages].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  addMessage(msg: { nom: string; email: string; telephone: string; sujet: string; message: string }) {
    const newMsg: Message = {
      id: Date.now(),
      nom: msg.nom,
      email: msg.email,
      telephone: msg.telephone,
      sujet: msg.sujet,
      message: msg.message,
      date: new Date(),
      lu: false,
      reponse: ''
    };
    this.messages.push(newMsg);
    this.saveMessages();
    console.log('Message ajouté:', newMsg);
    console.log('Total messages:', this.messages.length);
  }

  markAsRead(id: number) {
    const msg = this.messages.find(m => m.id === id);
    if (msg) { msg.lu = true; this.saveMessages(); }
  }

  saveResponse(id: number, reponse: string) {
    const msg = this.messages.find(m => m.id === id);
    if (msg) { msg.reponse = reponse; msg.lu = true; this.saveMessages(); }
  }

  deleteMessage(id: number) {
    this.messages = this.messages.filter(m => m.id !== id);
    this.saveMessages();
  }

  getUnreadCount(): number {
    return this.messages.filter(m => !m.lu).length;
  }

  private saveMessages() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.messages));
  }

  private loadMessages() {
    const data = localStorage.getItem(this.storageKey);
    if (data) {
      this.messages = JSON.parse(data);
    }
  }
}