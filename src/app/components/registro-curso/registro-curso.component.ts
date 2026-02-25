import { Component } from '@angular/core';
import { CursoService } from '../../services/curso.service';

@Component({
  selector: 'app-registro-curso',   
  templateUrl: './registro-curso.component.html',
  styleUrls: ['./registro-curso.component.css']
})
export class RegistroCursoComponent {

  
  
  nombre: string = '';
  duracion: number | null = null;
  nivel: 'Básico' | 'Intermedio' | 'Avanzado' = 'Básico';

  
  constructor(private cursoService: CursoService) {}

  
  agregarCurso(): void {
    
    if (!this.nombre.trim() || !this.duracion || this.duracion <= 0) {
      alert('Por favor completa todos los campos correctamente ');
      return; 
    }

    
    this.cursoService.agregarCurso(this.nombre.trim(), this.duracion, this.nivel);

    
    this.nombre = '';
    this.duracion = null;
    this.nivel = 'Básico';
  }
}
