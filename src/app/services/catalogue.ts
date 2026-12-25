import { Injectable } from '@angular/core';
import { ApiService } from './api';

export interface CatalogueItem {
  id?: string;
  titre: string;
  type: string;
  description: string;
  duree: string;
  niveau: string;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class CatalogueService {
  
  constructor(private api: ApiService) {}

async getItems(): Promise<CatalogueItem[]> {
  console.log('Appel API...');
  const data = await this.api.getItems();
  console.log('Données reçues:', data);
  return data;
}

  addItem(item: CatalogueItem) {
    return this.api.addItem(item);
  }

  updateItem(id: string, data: any) {
    return this.api.updateItem(id, data);
  }

  deleteItem(id: string) {
    return this.api.deleteItem(id);
  }
}