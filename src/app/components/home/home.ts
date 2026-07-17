// Archivo: src/app/components/home/home.ts
import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero'; 

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent], 
  templateUrl: './home.html'
})
export class HomeComponent { }