import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ActualitesService {
  private baseUrl = 'http://localhost/api/actualites.php';

  async getItems(): Promise<any[]> {
    const res = await fetch(this.baseUrl);
    return res.json();
  }

  async addItem(item: any) {
    const res = await fetch(this.baseUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(item) });
    return res.json();
  }

  async updateItem(id: any, data: any) {
    const res = await fetch(`${this.baseUrl}?id=${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    return res.json();
  }

  async deleteItem(id: any) {
    const res = await fetch(`${this.baseUrl}?id=${id}`, { method: 'DELETE' });
    return res.json();
  }
}