import { Injectable } from '@angular/core';
import { UtilityService } from './utility.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { global }  from 'src/config/global';
import { Observable, throwError } from 'rxjs';
import { NetworkService } from './network.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
 
 constructor(
    private network: NetworkService,
    private http: HttpClient,
    public utility: UtilityService,
  ) { }

  getData(): Observable <any>{
    if(this.network.isOnline()){
        return this.http.get(global.url_api + 'file/get.php').pipe(
            map(res => res)
        );
    }else{
        this.utility.dismissLoader();
        this.network.showToastOffline();
        return throwError("No internent connection");
    }
  }

  deleteData(data: any): Observable <any>{
    if(this.network.isOnline()){
        return this.http.delete(global.url_api + 'file/delete.php', { params: {id: data.id } }).pipe(
            map(res => res)
        );
    }else{
        this.utility.dismissLoader();
        this.network.showToastOffline();
        return throwError("No internet connection");
    }
  }

  deleteAllData(): Observable <any>{
    if(this.network.isOnline()){
        return this.http.delete(global.url_api + 'file/delete_all.php').pipe(
            map( res => res)
        );
    }else{
        this.utility.dismissLoader();
        this.network.showToastOffline();
        return throwError("No internet connection");
    }
  }
}