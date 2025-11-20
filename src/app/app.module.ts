import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PacienteComponent } from './modules/paciente/paciente.component';
import { HttpClientModule } from '@angular/common/http';
import { PacienteCreateComponent } from './modules/paciente-create/paciente-create.component';

@NgModule({
  declarations: [
    AppComponent,
    PacienteComponent,
    PacienteCreateComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
