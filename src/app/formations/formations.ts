import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormationsService } from '../services/formations';

@Component({
  selector: 'app-formations',
  standalone: true,
  imports: [NgFor, NgIf, RouterLink],
  templateUrl: './formations.html',
  styleUrl: './formations.css'
})
export class Formations implements OnInit {
  
  formationsLangues: any[] = [];
  formationsBureautique: any[] = [];

  constructor(
    private formationsService: FormationsService,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit() {
    const all = await this.formationsService.getFormations();
    this.formationsLangues = all.filter((f: any) => f.categorie === 'langues');
    this.formationsBureautique = all.filter((f: any) => f.categorie === 'bureautique');
    this.cdr.detectChanges();
  }
}