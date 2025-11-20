export interface paciente {
  id: number;
  nombres: string;
  apellidos: string;
  tipoDocumento: string;
  numeroDocumento: string;
  correoElectronico: string;
  cotizante: boolean;
  fechaNacimiento: Date;
  direccion: string;
  genero: string;
  subRed: string;
  localidad: string;
  genero_id:number;
  subRed_Id:number; 
  tipoDocumento_Id:number;
  telefono:number; 
  activo:number;
}
