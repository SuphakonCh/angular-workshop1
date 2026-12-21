import { Component, inject, signal, computed } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { Dialog } from '../dialog/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { DeleteDialog } from '../delete-dialog/delete-dialog';
import { DateAdapter } from '@angular/material/core';
import { Search } from '../search/search';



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
  imports: [MatTableModule, Search],
  selector: 'app-table',
  styleUrl: './table.css',
  templateUrl: './table.html',
})
export class Table {


  columnHeader: string[] = ['no', 'id', 'name', 'birth', 'age',
    'sex', 'writeTime', 'writeBy', 'action'];

  data = signal<UserRow[]>([]);
  //ใหม่
  searchData = signal({
    fullName: '',//ทดลองส่งชื่อ
    id: '',
    sex: '',

  });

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

  // ฟิลเตอร์หาข้อมูลใหม่
  filteredRows = computed(() => {
  const keyword = this.searchData().fullName.trim().toLowerCase();
  const id = this.searchData().id.trim();
  const sex = this.searchData().sex;

  return this.data().filter(row => {
    const fullName = row.name + ' ' + row.lastName;

    const matchesName = keyword === '' || fullName.toLowerCase().includes(keyword);

    const matchesId = id === '' || row.id === id;

    const matchesSex = sex === '' || row.sex === sex;

    return matchesName && matchesId && matchesSex;
  });
});

  //รับข้อมูลค้นหาใหม่
  receiveSearch(result: { fullName: string;id: string ;sex: string }) {
    console.log(result);
  this.searchData.set({ ...result });
}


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
