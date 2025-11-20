import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PacienteComponent } from './modules/paciente/paciente.component';
import { PacienteCreateComponent } from './modules/paciente-create/paciente-create.component';


const routes: Routes = [
  {    path:'', redirectTo:'paciente', pathMatch:'full'  },
  {    path: 'paciente', component:PacienteComponent  },
  {   path: 'paciente/paciente-create/paciente-create/:id', component:PacienteCreateComponent  },
  {   path: 'paciente/paciente-create/paciente-create', component:PacienteCreateComponent  },
  {    path:'**', redirectTo:'paciente'  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
