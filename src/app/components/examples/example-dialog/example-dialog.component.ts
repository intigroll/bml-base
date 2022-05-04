import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogComponent } from '@ui/dialog/dialog.component';

@Component({
  selector: 'bml-example-dialog',
  templateUrl: './example-dialog.component.html',
})
export class ExampleDialogComponent {
  public confirmButton = true;

  public closeButton = true;

  public constructor(private dialogRef: MatDialogRef<DialogComponent>) { }

  public handleClose(): void {
    this.dialogRef.close();
  }
}
