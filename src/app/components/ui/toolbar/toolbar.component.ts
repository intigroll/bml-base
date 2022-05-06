import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'bml-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss'],
})
export class ToolbarComponent {
  constructor(
    private router: Router,
    // private cs: ClientService,
    // private ssn: SidenavService
  ) { }

  public redirect(): void {
    this.router.navigate(['/']);
  }
}
