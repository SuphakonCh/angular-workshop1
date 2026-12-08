import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Table } from './table/table';

@Component({
  imports: [RouterOutlet, Table],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular-Workshop1');
}
