import {
  Component,
  Inject,
  Input,
} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'bml-dialog',
  templateUrl: './dialog.component.html',
})
export class DialogComponent {
  @Input() title = '';

  @Input() onClose?: () => void;

  @Input() onConfirm?: () => void;

  constructor(
    public dialogRef: MatDialogRef<DialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: unknown,
  ) { }
}
