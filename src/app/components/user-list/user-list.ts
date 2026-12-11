import { Component, inject, signal } from '@angular/core';
import { Servive } from '../../services/servive';
import { Users } from '../../services/interfaces';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-list',
  imports: [RouterLink],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  private userservice=inject(Servive);
  router=inject(Router)
  
  Employees=signal<Users[]>([]);

  ngOnInit(){
    this.loademployees()
  }



  loademployees(){
    this.userservice.getEmployees().subscribe((data)=>{
      this.Employees.set(data);
    })
  }

  delemployee(id:string){
    if(confirm("Delete this user")){
    this.userservice.deleteEmployee(id).subscribe(()=>this.loademployees());

  }}

}
