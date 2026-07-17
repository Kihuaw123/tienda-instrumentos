import { Component, OnInit } from '@angular/core';
import { InstrumentoService } from '../../services/instrumento.service';
import { Instrumento } from '../../model/instrumento';

@Component({
  selector: 'app-instrumentos',
  templateUrl: './instrumentos.html',
  styleUrls: ['./instrumentos.css']
})
export class InstrumentosComponent implements OnInit {
  listaInstrumentos: Instrumento[] = [];

  constructor(private instrumentoService: InstrumentoService) {}

  ngOnInit(): void {
    this.instrumentoService.getInstrumentos().subscribe({
      next: (data) => {
        this.listaInstrumentos = data;
      },
      error: (err) => {
        console.error('Error al cargar instrumentos:', err);
      }
    });
  }

  borrar(id: string | undefined) {
    if (id) {
      this.instrumentoService.deleteInstrumento(id).subscribe(() => {
        this.listaInstrumentos = this.listaInstrumentos.filter(i => i.id !== id);
      });
    }
  }
}