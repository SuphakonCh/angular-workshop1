import { Component, inject, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { Dialog } from '../dialog/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { DatePipe } from '@angular/common';
import { DeleteDialog } from '../delete-dialog/delete-dialog';
import { test } from 'node:test';


@Component({
  imports: [MatTableModule, DatePipe],
  selector: 'app-table',
  styleUrl: './table.css',
  templateUrl: './table.html',
})
export class Table {


  columnHeader: string[] = ['no', 'id', 'name', 'birth', 'age',
    'sex', 'writeTime', 'writeBy', 'action'];

  data = signal<string[][]>([

  ]);


  nextUserId = 1;


  dialog = inject(MatDialog);



  openDialog(mode: 'add' | 'edit', row: String[] | null): void {
  console.log(row)
    const dialogRef = this.dialog.open(Dialog, {
      width: '600px',
      data: { mode: mode, row: row },


    });

    console.log(mode);
    console.log(row);



    dialogRef.afterClosed().subscribe(result => {
      console.log(result);

      const saveTime = new Date().toISOString();


      if (result === undefined) {
        return;
      }

      const newRow = [
        '',
        String(this.nextUserId),
        result.name,
        result.birthDate,
        result.age,
        result.sex,
        saveTime,
        result.name,
        result.lastName,
      ]

      //const testNewRow ={
      //  no: '',
      //  id: String(this.nextUserId),
      //  name: result.name,
      //  birthDate: result.birthDate,
      //  age: result.age,
      //  sex: result.sex,
      //  writeTime: saveTime,
      //  writeBy: result.name,
      //  lastName: result.lastName
      //};

      if (mode === 'edit' && row !== null) {
        this.data.update(rows => {

          const updatedRows = rows.map(currentRow => {

            if (currentRow[1] === row[1]) {
              const editeRow = [...currentRow]

              editeRow[2] = result.name
              editeRow[3] = result.birthDate
              editeRow[4] = result.age
              editeRow[5] = result.sex
              editeRow[6] = saveTime
              editeRow[7] = result.name
              editeRow[8] = result.lastName
              return editeRow
            }
            return currentRow
          })
          return updatedRows
        })
        return;
      }

      this.data.update(rows => {
        const updatedRows = [...rows, newRow]
        return updatedRows
      });

      this.nextUserId = this.nextUserId + 1;
    });

  }

  openDeleteDialog(row: string[]): void {
    const dialogRef = this.dialog.open(DeleteDialog, {
      width: '420px',

      data: { row: row },

    });

    dialogRef.afterClosed().subscribe(result => {
      if (result !== true) {
        return;
      }

      const deleteId = row[1];

      this.data.update(rows => {
        const leftRows = rows.filter(currentRow => {
          const keep = currentRow[1] !== deleteId
          return keep;
        });

        return leftRows;
      });
    });
  }
}
