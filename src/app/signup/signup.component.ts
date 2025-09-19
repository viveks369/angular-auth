import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AppModule } from '../app.module';
import * as bcrypt from 'bcryptjs';

@Component({
  selector: 'app-signup',
  imports: [AppModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent{
  data :any;
  firstname : any;
  lastname: any;
  email : any;
  password: any;
  hashedpassword: any;
  signupForm: FormGroup | any;
  baseurl = "http://localhost:3000"

  constructor(public http: HttpClient,public formBuilder: FormBuilder){}

  ngOnInIt(){
    this.signupForm = this.formBuilder.group({
      firstname : ['', Validators.required],
      lastname : ['', Validators.required],
      email : ['', Validators.required],
      password : ['', Validators.required]
    })
    this.getUsers().subscribe(data => {
        this.data = data;
        console.log("Data:", data);
    })
  }

  getUsers() {
    return this.http.get(this.baseurl);
  }

  registeruser(){
    const salt = bcrypt.genSaltSync(10);
      this.hashedpassword = bcrypt.hashSync(this.signupForm.value.password, salt);
      console.log(this.hashedpassword);
      this.http.post( this.baseurl+'/register' , { 
        firstname : this.signupForm.value.firstname, 
        lastname : this.signupForm.value.lastname,
        email: this.signupForm.value.email,
        pasword: this.signupForm.value.hashedpassword
      }).subscribe(response => {
          console.log(response);
          if(response){
            alert("Registration Successful !");
          }
          else{
            alert("Please try again");
          }
      });
  }

}
