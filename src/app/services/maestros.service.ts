import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http'
import { Observable } from 'rxjs';
import { maestro } from '../Models/maestro.model'; 
@Injectable({
  providedIn: 'root'
})
export class MaestrosService {

  
  private url = 'https://localhost:44306/api/maestro';


  constructor(private http: HttpClient) { }

  getGenerosAll():Observable<maestro[]>{
    return this.http.get<maestro[]>(this.url + "/GetGeneros");
  }
 
  getTiposDocumentosAll():Observable<maestro[]>{
    return this.http.get<maestro[]>(this.url + "/GetTiposDocumentos");
  }

  getSubRedAll():Observable<maestro[]>{
    return this.http.get<maestro[]>(this.url + "/GetTiposSubRed");
  }



}
