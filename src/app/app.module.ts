
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import{ ReactiveFormsModule} from '@angular/forms';
import { AppComponent } from './app.component';
import { StudentComponent } from './student/student.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AddStudentComponent } from './add-student/add-student.component';

@NgModule({

  // Register components, directives and pipes
  declarations: [
    AppComponent,
    StudentComponent,
    DashboardComponent,
    AddStudentComponent
  ],

  // Import required Angular modules
  imports: [
    BrowserModule,
    ReactiveFormsModule
  ],

  // Register services
  providers: [],

  // Start root component
  bootstrap: [AppComponent]

})
export class AppModule {
  isVisible:boolean =true;
  

}
