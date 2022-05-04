import { Component } from '@angular/core';
import Tag from '@type/tag';
import { MatDialog } from '@angular/material/dialog';
import {
  ExampleDialogComponent,
} from '@components/examples/example-dialog/example-dialog.component';

@Component({
  selector: 'bml-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  public title = 'bml-base';

  public tags: Tag[] = [
    { tag: 'Tag 1' },
    { tag: 'Tag 2' },
    { tag: 'Tag 3' },
    { tag: 'Tag 4' },
  ];

  public items = [
    {
      value: 'bml 1',
      viewValue: 'bauhaus',
    },
    {
      value: 'bml 2',
      viewValue: 'mobility',
    },
    {
      value: 'bml 3',
      viewValue: 'lab',
    },
  ];

  public value = '';

  public constructor(public dialog: MatDialog) { }

  public openExampleDialog(): void {
    this.dialog.open(ExampleDialogComponent, {});
  }
}
