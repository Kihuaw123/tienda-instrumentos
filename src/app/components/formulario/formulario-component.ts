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
  
  // Guardamos el ID si estamos en modo edición (null si es creación)
  idEditando = signal<string | null>(null);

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

  // Método unificado para Crear o Actualizar
  guardarInstrumento() {
    if (this.idEditando()) {
      // --- MODO ACTUALIZAR ---
      const id = this.idEditando()!;
      this.instrumentoService.putInstrumento(id, this.nuevoInstrumento).subscribe({
        next: () => {
          // Actualizamos la lista localmente con los datos editados
          this.listaInstrumentos.set(
            this.listaInstrumentos().map(inst => 
              inst.id === id ? { ...this.nuevoInstrumento, id } : inst
            )
          );
          this.limpiarFormulario();
          console.log('¡Actualizado con éxito!');
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      // --- MODO REGISTRAR (Tu lógica original) ---
      const instrumentoAGuardar = { ...this.nuevoInstrumento };

      this.instrumentoService.postInstrumento(instrumentoAGuardar).subscribe({
        next: (res) => {
          const instrumentoCreado: Instrumento = {
            ...instrumentoAGuardar,
            id: res.name 
          };

          this.listaInstrumentos.set([instrumentoCreado, ...this.listaInstrumentos()]);
          this.limpiarFormulario();
          console.log('¡Guardado con éxito!');
        },
        error: (err) => console.error('Error al guardar:', err)
      });
    }
  }

  // Copia la información del instrumento seleccionado al formulario
  seleccionarParaEditar(instrumento: Instrumento) {
    if (!instrumento.id) return;
    
    this.idEditando.set(instrumento.id);
    this.nuevoInstrumento = {
      nombre: instrumento.nombre,
      categoria: instrumento.categoria,
      marca: instrumento.marca,
      precio: instrumento.precio,
      stock: instrumento.stock
    };
  }

  // Limpia el formulario y resetea el modo edición
  limpiarFormulario() {
    this.idEditando.set(null);
    this.nuevoInstrumento = {
      nombre: '',
      categoria: '',
      marca: '',
      precio: 0,
      stock: 0,
    };
  }

  eliminarInstrumento(id: string) {
    if (confirm('¿Seguro que deseas quitar este instrumento del inventario?')) {
      this.instrumentoService.deleteInstrumento(id).subscribe({
        next: () => {
          this.listaInstrumentos.set(
            this.listaInstrumentos().filter(inst => inst.id !== id)
          );
          // Si eliminamos justo el que estamos editando, limpiamos el formulario
          if (this.idEditando() === id) {
            this.limpiarFormulario();
          }
          console.log('Eliminado con éxito');
        },
        error: (err) => {
          console.error('Error al eliminar:', err);
        }
      });
    }
  }
}