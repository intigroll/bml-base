import { Component } from '@angular/core';
import IconfigFile, { Customer } from '@interfaces/Iconfig-file';
import { ReadAppConfigService } from '@services/read-app-config.service';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  public title = 'bml-base';

  public dataSources = '';

  private configFile: IconfigFile = {} as IconfigFile;

  private customer: Customer = {} as Customer;

  public constructor(private readAppConfig: ReadAppConfigService) {
    this.readAppConfig.getConfigFile().subscribe((configFile: IconfigFile) => {
      this.configFile = configFile;
      // eslint-disable-next-line prefer-destructuring
      this.customer = this.readAppConfig.getCustomerFromAppConfigByShortName('swe', this.configFile)[0];
      if (!environment.production) {
        localStorage.setItem('homeUri', 'https://bml-test.wla-backend.de/');
      }
      if (environment.production) {
        localStorage.setItem('homeUri', this.customer.homeUri);
      }
    });
  }
}
