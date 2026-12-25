import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { CatalogueService, CatalogueItem } from '../services/catalogue';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css'
})
export class Catalogue implements OnInit {
  
  items: CatalogueItem[] = [];
  loading = true;

  constructor(
    private catalogueService: CatalogueService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit() {
    await this.loadItems();
  }

  async loadItems() {
    this.loading = true;
    this.items = await this.catalogueService.getItems();
    this.loading = false;
    this.cdr.detectChanges();
  }
}