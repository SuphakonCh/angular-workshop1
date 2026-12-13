import { Component, inject, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import {  NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule, MatButtonModule,
    MatFormFieldModule, MatInputModule, MatDialogTitle,
    MatDialogContent, MatDialogActions, MatSelectModule,
    MatDatepickerModule,],

  selector: 'app-dialog',
  styleUrl: './dialog.css',
  templateUrl: './dialog.html',
  providers: []
})
export class Dialog {

  dialogRef = inject(MatDialogRef<Dialog>);
  data = inject(MAT_DIALOG_DATA);

  getData: any = { name: '', lastName: '', sex: '', birthDate: null, age: ''};

  ngOnInit() {
  const row = this.data.row;

  if (this.data.mode === 'edit' && row !== undefined) {
    this.getData.name = row.name; 
    this.getData.lastName = row.lastName;
    this.getData.birthDate = row.birthDate;
    this.calculateAge(this.getData.birthDate);
    this.getData.sex = row.sex;
  }
}
  
  today = new Date(); 

  calculateAge(birthDate: Date | null) {
    console.log(birthDate);
  
    if(birthDate === null) {
      this.getData.age = null
      return ;
    }

    const today = this.today;
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 
      && today.getDate() < birthDate.getDate())) {
      age = age - 1;
    }
    this.getData.age = age
  }



  closeDialog() {
    this.dialogRef.close();
  }
  saveDialog(userForm: NgForm) {
    const nameBlank = this.getData.name.trim() === '';
    const lastNameBlank = this.getData.lastName.trim() === '';

  if (userForm.invalid || nameBlank || lastNameBlank) {
    userForm.form.markAllAsTouched();
    return;
  }

  this.dialogRef.close(this.getData);
}

}
