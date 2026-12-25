import { Injectable } from '@angular/core';

export interface Formation {
  id?: string;
  titre: string;
  categorie: string;
  description: string;
  niveau: string;
  duree: string;
  populaire: boolean;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class FormationsService {
  
  private baseUrl = 'http://localhost/api/formations.php';

  async getItems(): Promise<Formation[]> {
    const response = await fetch(this.baseUrl);
    return response.json();
  }

  async getFormations(): Promise<Formation[]> {
    return this.getItems();
  }

  async addFormation(item: Formation) {
    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    });
    return response.json();
  }

  async updateFormation(id: string, data: any) {
    const response = await fetch(`${this.baseUrl}?id=${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async deleteFormation(id: string) {
    const response = await fetch(`${this.baseUrl}?id=${id}`, {
      method: 'DELETE'
    });
    return response.json();
  }
}