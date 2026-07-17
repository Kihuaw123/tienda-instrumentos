import { Component, signal, inject, OnInit } from '@angular/core';
import { Instrumento } from '../../model/instrumento';
import { InstrumentoService } from '../../services/instrumento.service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-formulario-instrumentos',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario.component.html'
})
export class FormularioInstrumentosComponent implements OnInit {

  private instrumentoService = inject(InstrumentoService);

  
  listaInstrumentos = signal<Instrumento[]>([]);

  
  nuevoInstrumento: Instrumento = {
    nombre: '',
    categoria: '',
    marca: '',
    precio: 0,
    stock: 0,
  };

  ngOnInit(): void {
    
    this.instrumentoService.getInstrumentos().subscribe({
      next: (res) => {
        this.listaInstrumentos.set(res);
      },
      error: (err) => {
        console.error('Error al cargar inventario:', err);
      }
    });
  }

  registrarInstrumento() {
    console.log('Registrando en Firebase:', this.nuevoInstrumento);

    
    const instrumentoAGuardar = { ...this.nuevoInstrumento };

    this.instrumentoService.postInstrumento(instrumentoAGuardar).subscribe({
      next: (res) => {
        const instrumentoCreado: Instrumento = {
          ...instrumentoAGuardar,
          id: res.name 
        };

        
        this.listaInstrumentos.set([instrumentoCreado, ...this.listaInstrumentos()]);

        
        this.nuevoInstrumento = {
          nombre: '',
          categoria: '',
          marca: '',
          precio: 0,
          stock: 0,
        };
        console.log('¡Guardado con éxito!');
      },
      error: (err) => {
        console.error('Error al guardar:', err);
      }
    });
  }

  eliminarInstrumento(id: string) {
    if (confirm('¿Seguro que deseas quitar este instrumento del inventario?')) {
      this.instrumentoService.deleteInstrumento(id).subscribe({
        next: () => {
          
          this.listaInstrumentos.set(
            this.listaInstrumentos().filter(inst => inst.id !== id)
          );
          console.log('Eliminado con éxito');
        },
        error: (err) => {
          console.error('Error al eliminar:', err);
        }
      });
    }
  }
}   