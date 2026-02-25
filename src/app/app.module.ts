import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';  

import { AppComponent } from './app.component';
import { RegistroCursoComponent } from './components/registro-curso/registro-curso.component';
import { ListaCursosComponent } from './components/lista-cursos/lista-cursos.component';

@NgModule({
  declarations: [
    
    AppComponent,
    RegistroCursoComponent,
    ListaCursosComponent
  ],
  imports: [
    BrowserModule,   
    FormsModule      
  ],
  providers: [],
  bootstrap: [AppComponent]  
})
export class AppModule { }
