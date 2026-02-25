import { Injectable } from '@angular/core';
import { Curso } from '../models/curso.model';

@Injectable({
  providedIn: 'root'
})
export class CursoService {

  
  
  private cursos: Curso[] = [];

  
  private contadorId: number = 1;

  
  
  obtenerCursos(): Curso[] {
    return this.cursos;
  }

  
  
  agregarCurso(nombre: string, duracion: number, nivel: 'Básico' | 'Intermedio' | 'Avanzado'): void {
    const nuevoCurso: Curso = {
      id: this.contadorId,     
      nombre: nombre,
      duracion: duracion,
      nivel: nivel,
      estado: 'Activo'         
    };

    this.cursos.push(nuevoCurso);  
    this.contadorId++;              
  }

  
  
  cambiarEstado(id: number): void {
    
    const curso = this.cursos.find(c => c.id === id);

    
    if (curso) {
      curso.estado = curso.estado === 'Activo' ? 'Inactivo' : 'Activo';
      
    }
  }

  
  eliminarCurso(id: number): void {
    
    this.cursos = this.cursos.filter(c => c.id !== id);
  }
}
