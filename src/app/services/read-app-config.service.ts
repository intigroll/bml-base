import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import IconfigFile from '@interfaces/Iconfig-file';

@Injectable({
  providedIn: 'root',
})
export class ReadAppConfigService {
  private CONFIG_URL = 'assets/data/config.json';

  public constructor(private httpClient: HttpClient) { }

  public getConfigFile(): Observable<IconfigFile> {
    return this.httpClient.get<IconfigFile>(this.CONFIG_URL);
  }
}
