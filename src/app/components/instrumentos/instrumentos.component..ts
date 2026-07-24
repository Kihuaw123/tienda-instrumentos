import { Component, OnInit } from '@angular/core';
import { CommonModule, NgClass, NgIf, NgFor } from '@angular/common'; // <-- Importar directivas de Angular
import { FormsModule } from '@angular/forms'; // <-- Importar para [(ngModel)]
import { InstrumentoService } from '../../services/instrumento.service';
import { Instrumento } from '../../model/instrumento';

@Component({
  selector: 'app-instrumentos',
  standalone: true, // <-- Si es un componente standalone
  imports: [
    CommonModule,  // Incluye NgClass, NgIf, NgFor de un solo golpe
    FormsModule    // Permite usar [(ngModel)] en el filtro
  ],
  templateUrl: './instrumentos.html',
  styleUrls: ['./instrumentos.css']
})
export class InstrumentosComponent implements OnInit {
  listaInstrumentos: Instrumento[] = [];
  cargando: boolean = true;
  filtroCategoria: string = '';

  constructor(private instrumentoService: InstrumentoService) {}

  ngOnInit(): void {
    this.cargarInstrumentos();
  }

  cargarInstrumentos(): void {
    this.cargando = true;
    this.instrumentoService.getInstrumentos().subscribe({
      next: (data) => {
        this.listaInstrumentos = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar instrumentos:', err);
        this.cargando = false;
      }
    });
  }

  borrar(id: string | undefined): void {
    if (!id) return;

    if (confirm('¿Deseas eliminar este instrumento del catálogo?')) {
      this.instrumentoService.deleteInstrumento(id).subscribe({
        next: () => {
          this.listaInstrumentos = this.listaInstrumentos.filter(i => i.id !== id);
        },
        error: (err) => console.error('Error al borrar:', err)
      });
    }
  }

  get instrumentosFiltrados(): Instrumento[] {
    if (!this.filtroCategoria) return this.listaInstrumentos;
    return this.listaInstrumentos.filter(
      item => item.categoria.toLowerCase() === this.filtroCategoria.toLowerCase()
    );
  }
}