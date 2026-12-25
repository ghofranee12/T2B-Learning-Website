import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-entreprise',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './entreprise.html',
  styleUrl: './entreprise.css'
})
export class Entreprise implements OnInit {
  
  formations: any[] = [];

  constructor(private cdr: ChangeDetectorRef) {}

  async ngOnInit() {
    const response = await fetch('http://localhost/api/formations_entreprise.php');
    this.formations = await response.json();
    this.cdr.detectChanges();
  }
}