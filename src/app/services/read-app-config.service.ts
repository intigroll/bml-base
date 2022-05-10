import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import IconfigFile, { Customer } from '@interfaces/Iconfig-file';

@Injectable({
  providedIn: 'root',
})
export class ReadAppConfigService {
  private CONFIG_URL = 'assets/config/app.config.json';

  public constructor(private httpClient: HttpClient) { }

  public getConfigFile(): Observable<IconfigFile> {
    return this.httpClient.get<IconfigFile>(this.CONFIG_URL);
  }

  public getCustomerFromAppConfigByShortName(
    shortName: string,
    appConfig: IconfigFile,
  ): Customer[] {
    return appConfig.customers.filter((c: Customer) => c.shortName === shortName);
  }
}
