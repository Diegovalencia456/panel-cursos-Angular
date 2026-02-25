export interface Curso {
  id: number;           
  nombre: string;       
  duracion: number;     
  nivel: 'Básico' | 'Intermedio' | 'Avanzado';  
  estado: 'Activo' | 'Inactivo';                
}
