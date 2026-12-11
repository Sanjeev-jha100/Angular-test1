import { Component, inject, Inject } from '@angular/core';
import { Servive } from '../../services/servive';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Users } from '../../services/interfaces';

@Component({
  selector: 'app-user-edit',
  imports: [ReactiveFormsModule],
  templateUrl: './user-edit.html',
  styleUrl: './user-edit.css',
})
export class UserEdit {

  private userservice=inject(Servive);
  private fb=inject(FormBuilder);
  private router=inject(Router);
  private route=inject(ActivatedRoute)

  userId='';
   
  userform=this.fb.group({
    name:['',Validators.required],
    age:[ null as number | null,Validators.required],
    email:['',[Validators.required,Validators.email]]
  })

  ngOnInit(){
    this.userId=this.route.snapshot.paramMap.get('id') ?? '';
    if(this.userId){
      this.userservice.getId(this.userId).subscribe((user)=>{
        this.userform.patchValue({
          name:user.name,
          age:user.age,
          email:user.email
        })
      })
    }
  }

  onUpdate(){
    if(this.userform.valid){
      const updated:Users={
        name:this.userform.value.name!,
        age:Number(this.userform.value.age),
        email:this.userform.value.email!
      }
      this.userservice.editEmployee(this.userId,updated).subscribe(()=>{
        this.router.navigate(['/'])
      })
    }}


    cancel(){
      this.router.navigate(['/'])
    }
  }
