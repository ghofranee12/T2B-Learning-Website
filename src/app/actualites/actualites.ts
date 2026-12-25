import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ActualitesService } from '../services/actualites';

@Component({
  selector: 'app-actualites',
  standalone: true,
  imports: [NgFor, RouterLink],
  templateUrl: './actualites.html',
  styleUrl: './actualites.css'
})
export class Actualites implements OnInit {
  items: any[] = [];

  constructor(private api: ActualitesService, private cdr: ChangeDetectorRef) {}

  async ngOnInit() {
    this.items = await this.api.getItems();
    this.cdr.detectChanges();
  }
}