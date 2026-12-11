import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Users } from './interfaces';

@Injectable({
  providedIn: 'root',
})
export class Servive {
  private http=inject(HttpClient);
  private apiurl='http://localhost:3000/Employees';

  getEmployees(){
    return this.http.get<Users[]>(this.apiurl)
  }
  addEmployee(data:Users){
   return this.http.post<Users>(this.apiurl,data);


  }
  deleteEmployee(id:string){
    return this.http.delete<Users>(`${this.apiurl}/${id}`)
  }
  getId(id:string){
    return this.http.get<Users>(`${this.apiurl}/${id}`)
  }
  editEmployee(id:string,data:Users){
    return this.http.put<Users>(`${this.apiurl}/${id}`,data)

  }
  
}
