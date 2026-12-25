import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgIf } from '@angular/common';
import { ApiService } from '../services/api';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [NgIf],
  templateUrl: './detail.html',
  styleUrl: './detail.css'
})
export class Detail implements OnInit {
  
  item: any = null;
  showFullImage = false;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    const items = await this.api.getItems();
    this.item = items.find((i: any) => String(i.id) === String(id));
    this.loading = false;
    this.cdr.detectChanges();
  }

  openImage() { this.showFullImage = true; this.cdr.detectChanges(); }
  closeImage() { this.showFullImage = false; this.cdr.detectChanges(); }
  goBack() { window.history.back(); }
}