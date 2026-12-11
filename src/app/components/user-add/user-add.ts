import { Component, inject } from '@angular/core';
import { Servive } from '../../services/servive';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Users } from '../../services/interfaces';

@Component({
  selector: 'app-user-add',
  imports: [ReactiveFormsModule],
  templateUrl: './user-add.html',
  styleUrl: './user-add.css',
})
export class UserAdd {
  private userservice=inject(Servive);
  router=inject(Router);
  private fb=inject(FormBuilder);

  userform =this.fb.group({
    name:['',Validators.required],
    age:['',Validators.required],
    email:['',[Validators.required,Validators.email]]

  })

  adduser(){
    if(this.userform.valid){
      const payload:Users={
        name:this.userform.value.name!,
        age:Number(this.userform.value.age),
        email:this.userform.value.email!
      }
      this.userservice.addEmployee(payload).subscribe(()=>this.router.navigate(['/']))
    }
  }

}
