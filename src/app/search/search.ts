import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';

@Component({
  imports: [FormsModule,MatFormFieldModule, MatSelectModule],
  selector: 'app-search',
  styleUrl: './search.css',
  templateUrl: './search.html',
})
export class Search {

  searchData = {
    fullName: '',
    id: '',
    sex: '',
  };

  searchEvent = output<{ 
    fullName: string 
    id: string
    sex: string;
  }>();

  search() {
    this.searchEvent.emit(this.searchData);
  }
  clearSearch() {
    this.searchData.fullName = '';
    this.searchData.id = '';
    this.searchData.sex = '';
    this.searchEvent.emit(this.searchData);
  }
}
