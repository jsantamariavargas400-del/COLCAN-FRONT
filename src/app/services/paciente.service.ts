import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http'
import { Observable } from 'rxjs';
import { paciente } from '../Models/paciente.model';
@Injectable({
  providedIn: 'root'
})
export class PacienteService {


  private url = 'https://localhost:44306/api/paciente';

  constructor(private http: HttpClient) { }

//crear clase
  getPacientesAll():Observable<paciente>{
    return this.http.get<paciente>(this.url + "/GetPacientes");
  }

getPaciente(id:number):Observable<paciente>{
    return this.http.get<paciente>(this.url + "/GetPaciente", {
      params:{
        id:id
      }
    });
  }

  addPaciente(model:any):Observable<any>{
    return this.http.post<any>(this.url, model);
  }

    updatePaciente(model:any):Observable<any>{
    return this.http.put<any>(this.url, model);
  }

  deletePaciente(id:number):Observable<boolean>{
    return this.http.delete<boolean>(this.url + "/Delete", {
      params:{
       id:id.toString()
      }
    })
  }
}
