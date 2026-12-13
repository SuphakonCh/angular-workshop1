import { Component, inject, signal, computed } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { Dialog } from '../dialog/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { DeleteDialog } from '../delete-dialog/delete-dialog';
import { test } from 'node:test';
import { DateAdapter } from '@angular/material/core';



type UserRow = {
  id: string;
  name: string;
  lastName: string;
  birthDate: Date | null;
  age: number | '' | null;
  sex: string;
  writeTime: string;
  writeBy: string;
};

@Component({
  imports: [MatTableModule],
  selector: 'app-table',
  styleUrl: './table.css',
  templateUrl: './table.html',
})
export class Table {


  columnHeader: string[] = ['no', 'id', 'name', 'birth', 'age',
    'sex', 'writeTime', 'writeBy', 'action'];

  data = signal<UserRow[]>([]);
  searchText = signal('');


  dateAdapter = inject<DateAdapter<Date>>(DateAdapter);

  formatDisplayDate(value: Date | string | null): string {
    if (value === null) {
      return '';
    }

    let date: Date;

    if (typeof value === 'string') {
      date = new Date(value);
    } else {
      date = value;
    }

    return this.dateAdapter.format(date, {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  }

  nextUserId = 1;

  filteredRows = computed(() => {
    const keyword = this.searchText().trim().toLowerCase();

    if (keyword === '') {
      return this.data();
    }

    return this.data().filter(row => {
      const matchesName = row.name.toLowerCase().includes(keyword);
      const matchesLastName = row.lastName.toLowerCase().includes(keyword);
      const matchesId = row.id === keyword;
      const matchesSex = row.sex === keyword;
      const matchesBirthDate = this.formatDisplayDate(row.birthDate) === keyword;
      const matchesWriteDate = this.formatDisplayDate(row.writeTime) === keyword;

      return matchesName || matchesLastName || matchesId || matchesSex || matchesBirthDate || matchesWriteDate;
    });
  });


  dialog = inject(MatDialog);
  openDialog(mode: 'add' | 'edit', row: UserRow | null): void {
    console.log(row)
    const dialogRef = this.dialog.open(Dialog, {
      disableClose: true,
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

      const newRow: UserRow = {
        id: String(this.nextUserId),
        name: result.name,
        birthDate: result.birthDate,
        age: result.age,
        sex: result.sex,
        writeTime: saveTime,
        writeBy: result.name,
        lastName: result.lastName
      };

      if (mode === 'edit' && row !== null) {
        this.data.update(rows => {

          const updatedRows = rows.map(currentRow => {

            if (currentRow.id === row.id) {
              const editeRow = { ...currentRow }

              editeRow.name = result.name
              editeRow.birthDate = result.birthDate
              editeRow.age = result.age
              editeRow.sex = result.sex
              editeRow.writeTime = saveTime
              editeRow.writeBy = result.name
              editeRow.lastName = result.lastName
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

  openDeleteDialog(row: UserRow): void {
    const dialogRef = this.dialog.open(DeleteDialog, {
      width: '420px',
      disableClose: true,
      data: { row: row },

    });

    dialogRef.afterClosed().subscribe(result => {
      if (result !== true) {
        return;
      }

      const deleteId = row.id;

      this.data.update(rows => {
        const leftRows = rows.filter(currentRow => {
          const keep = currentRow.id !== deleteId
          return keep;
        });

        return leftRows;
      });
    });
  }
}
