import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parque',
  templateUrl: './parque.page.html',
  styleUrls: ['./parque.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class ParquePage {
  constructor() {}

  openSite(url: string) {
    window.open(url, '_blank');
  }
}
