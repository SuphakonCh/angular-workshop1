import {Component, inject, model, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';

@Component({
  imports: [MatButtonModule, MatFormFieldModule, MatInputModule, MatDialogTitle,
    MatDialogContent, MatDialogActions
  ],
  selector: 'app-delete-dialog',
  styleUrl: './delete-dialog.css',
  templateUrl: './delete-dialog.html',
})
export class DeleteDialog {
  dialogRef = inject(MatDialogRef<DeleteDialog>);
  data = inject(MAT_DIALOG_DATA);

  confirmDelete() {
    this.dialogRef.close(true);
  }

  cancelDelete() {
    this.dialogRef.close();
  }
}
