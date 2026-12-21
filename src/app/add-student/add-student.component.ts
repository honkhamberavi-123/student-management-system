import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.scss']
})
export class AddStudentComponent implements OnInit {
   studentForm!: FormGroup;

  constructor(private fb: FormBuilder){}

  ngOnInit(): void {
    this.studentForm =this.fb.group({
      name:['', Validators.required],

      email: ['', [Validators.required, Validators.email]],

      age:['', Validators.required],

      city:['', Validators.required]
    });
  }

  onSubmit(): void{
    if (this.studentForm.valid){
      console.log(this.studentForm.value);

      alert('student Added Successfull!');
      this.studentForm.reset()
    }
    else{
      this.studentForm.markAllAsTouched();
    }
  }
  }
