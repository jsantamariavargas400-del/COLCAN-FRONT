import { Component } from '@angular/core';
import { PacienteService } from 'src/app/services/paciente.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { paciente } from 'src/app/Models/paciente.model';
import { ActivatedRoute, Router } from '@angular/router';
import { MaestrosService } from 'src/app/services/maestros.service';
import { Observable } from 'rxjs';
import { maestro } from 'src/app/Models/maestro.model';


@Component({
  selector: 'app-paciente-create',
  templateUrl: './paciente-create.component.html',
  styleUrls: ['./paciente-create.component.css']
})
export class PacienteCreateComponent {

  generos$!:Observable<maestro[]>;  
  tiposDocumentos$!:Observable<maestro[]>;  
  subRed$!:Observable<maestro[]>;  
  form!: FormGroup;
  id!: number | null;
  modoEdicion = false;

  constructor(
    private pacienteService: PacienteService,
    private maestrosService: MaestrosService,
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarMaestros();
    this.form = this.createPaciente();

    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.modoEdicion = !!this.id;

    if (this.modoEdicion) {
      this.cargarPaciente(this.id);
    }
  }

  cargarPaciente(id: number) {
    this.pacienteService.getPaciente(id).subscribe(prod => {
     this.form = this.createPaciente(prod);
    });
  }

 createPaciente(paciente: Partial<paciente> = {}) {
  return this.formBuilder.group({
    Id: [paciente.id ?? 0],
    Nombres: [paciente.nombres ?? '', Validators.required],
    Apellidos: [paciente.apellidos ?? '', Validators.required],
    NumeroDocumento: [paciente.numeroDocumento ?? '', Validators.required],
    FechaNacimiento: [paciente.fechaNacimiento ?? '', Validators.required],
    CorreoElectronico: [paciente.correoElectronico ?? '', [Validators.required, Validators.email]],
    Direccion: [paciente.direccion ?? '', Validators.required],
    Cotizante: [paciente.cotizante ?? false],
    SubRed_Id: [paciente.subRed_Id ?? '', Validators.required],
    TipoDocumento_Id: [paciente.tipoDocumento_Id ?? '', Validators.required],
    Genero_id: [paciente.genero_id ?? '', Validators.required],
    Telefono: [paciente.telefono ?? '', Validators.required],
    Activo: [paciente.activo ?? '', Validators.required],


  });
}


cargarMaestros(){
  this.generos$ = this.maestrosService.getGenerosAll();
  this.tiposDocumentos$! =  this.maestrosService.getTiposDocumentosAll();
  this.subRed$! =  this.maestrosService.getSubRedAll();
}

  guardar() {    
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      alert('Campos incompletos')
      return;
    }

    const model: paciente = this.form.value;

    if (this.modoEdicion) {
      // ACTUALIZAR
      this.pacienteService.updatePaciente(model).subscribe({
        next: () => {
          alert('Paciente actualizado');
          this.router.navigate(['/pacientes']);
        },
        error: err => console.log(err)
      });
    } else {
      // CREAR
      this.pacienteService.addPaciente(model).subscribe({
        next: () => {
          alert('El paciente fue creado');
          this.router.navigate(['/pacientes']);
        },
        error: err => console.log(err)
      });
    }
  }
}
