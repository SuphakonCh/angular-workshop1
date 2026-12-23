import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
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
import { MatDatepickerModule } from '@angular/material/datepicker';

@Component({
  imports: [FormsModule,MatFormFieldModule, MatSelectModule, MatInputModule,
     MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose, MatDatepickerModule],
  selector: 'app-search',
  styleUrl: './search.css',
  templateUrl: './search.html',
})
export class Search {

  searchData = {
    fullName: '',
    id: '',
    sex: '',
    age: null as number | null,
    birthDate: null as Date | null,
    writeDate: null as Date | null,
    writeBy: '',
  };

  searchEvent = output<{ 
    fullName: string 
    id: string
    sex: string;
    age: number | null;
    birthDate: Date | null;
    writeDate: Date | null;
    writeBy: string;
  }>();

  search() {
    this.searchEvent.emit(this.searchData);
  }
  clearSearch() {
    this.searchData.fullName = '';
    this.searchData.id = '';
    this.searchData.sex = '';
    this.searchData.age = null;
    this.searchData.birthDate = null;
    this.searchData.writeDate = null;
    this.searchData.writeBy = '';
    this.searchEvent.emit(this.searchData);
  }
}
