import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent implements OnInit {
  //Student data
  studentname: string = "Ravi Honkhambe";
  studentage: number = 34;
  studentcity: string = "solapur";
  studentstate: string = "Maharashtra";
  studentcountry: string = "India";
  studentCourse: string = "Angular Developer";

message: string = '';
count: number= 0;

students:any[]= [
  {
  id:1,
  name:'Ravi Honkhambe',
  age:34,
  city:'solapur',
 },
 {
   id:2,
   name:'Pradeep Patil',
   age:30,
   city:'Barshi',

 },
 {
  id:3,
  name:'Nikita Honkhambe',
  age:26,
  city:'bhatmbare',

 }
];

isVisible: boolean = true;
studentGrade: string ='B'
  constructor() { }

  ngOnInit(): void {
  }

  showMessage(): void {
    this.message = "Angular is a front-end framework";
  }
     increaseCount(): void {
      this.count++;

     }
     decreaseCount(): void {
      this.count--;
     }
     resetCount(): void{
      this.count =0;
     }
  }
