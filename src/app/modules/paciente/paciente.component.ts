import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, observable } from 'rxjs';
import { PacienteService } from 'src/app/services/paciente.service';


@Component({
  selector: 'app-paciente',
  templateUrl: './paciente.component.html',
  styleUrls: ['./paciente.component.css']
})
export class PacienteComponent {

  pacientes$!:Observable<any>;

  constructor(private service:PacienteService, private router:Router){}


  ngOnInit(){
    this.cargarPacientes();
    this.service.getPacientesAll().subscribe({
      next:(resp) => {
        console.log(resp)
      }
    });
  }


  cargarPacientes(){
    this.pacientes$ = this.service.getPacientesAll();
  }

  view(id:number){
    this.router.navigate([`/paciente/paciente-create/paciente-create/${id}`])
  }


  crear(){
     this.router.navigate([`/paciente/paciente-create/paciente-create`])
  }

  delete(id:number){
    debugger
     this.service.deletePaciente(id).subscribe( {
      next: (resp) => {
         this.cargarPacientes();
      }
     })
  }
}
