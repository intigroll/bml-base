import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClient, HttpClientModule } from '@angular/common/http';

import { ToolbarComponent } from '@ui/toolbar/toolbar.component';
import { UserComponent } from '@ui/toolbar/user/user.component';
import { ClientSelectionComponent } from '@ui/toolbar/client-selection/client-selection.component';
import { HeaderMenuComponent } from '@ui/toolbar/header-menu/header-menu.component';
import { DialogComponent } from '@ui/dialog/dialog.component';

import { MatIconModule } from '@angular/material/icon';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import routing from './app-routing';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, 'assets/i18n/', '.json');
}

@NgModule({
  declarations: [
    AppComponent,
    ToolbarComponent,
    UserComponent,
    ClientSelectionComponent,
    HeaderMenuComponent,
    DialogComponent,
  ],
  imports: [
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    // -------------------------------------------------------------------------
    //                     L O C A L E
    // -------------------------------------------------------------------------
    TranslateModule.forRoot({
      defaultLanguage: 'de',
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    MatIconModule,
    MatDialogModule,
    MatButtonModule,
    routing,
  ],
  providers: [],
  bootstrap: [AppComponent],
})

export class AppModule { }
