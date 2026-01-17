import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductoService } from './services/producto.service';
import { ProductoComponent } from "./pages/producto/producto.component";

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, ProductoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}

