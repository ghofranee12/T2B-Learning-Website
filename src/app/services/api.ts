import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ApiService {
  
  private baseUrl = 'http://localhost/api/catalogue.php';

async getItems(): Promise<any[]> {
  console.log('Fetch vers:', this.baseUrl);
  const response = await fetch(this.baseUrl);
  const data = await response.json();
  console.log('Réponse API:', data);
  return data;
}

  async addItem(item: any) {
    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    });
    return response.json();
  }

  async updateItem(id: string, data: any) {
    const response = await fetch(`${this.baseUrl}?id=${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }

  async deleteItem(id: string) {
    const response = await fetch(`${this.baseUrl}?id=${id}`, {
      method: 'DELETE'
    });
    return response.json();
  }
}