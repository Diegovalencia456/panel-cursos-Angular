import { Component } from '@angular/core';
import { CursoService } from '../../services/curso.service';
import { Curso } from '../../models/curso.model';

@Component({
  selector: 'app-lista-cursos',
  templateUrl: './lista-cursos.component.html',
  styleUrls: ['./lista-cursos.component.css']
})
export class ListaCursosComponent {

  
  
  constructor(private cursoService: CursoService) {}

  
  
  get cursos(): Curso[] {
    return this.cursoService.obtenerCursos();
  }

  
  cambiarEstado(id: number): void {
    this.cursoService.cambiarEstado(id);
  }

  
  eliminarCurso(id: number): void {
    
    const confirmado = confirm('¿Estás seguro de que quieres eliminar este curso?');
    if (confirmado) {
      this.cursoService.eliminarCurso(id);
    }
  }
}
