import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Post } from '../interfaces/post';

@Injectable({
  providedIn: 'root',
})
export class AppDataService {
  private msg: BehaviorSubject<string> = new BehaviorSubject<string>(
    'Mensaje inicial'
  );

  constructor(private http: HttpClient) {}

  //* Peticion http para ejemplo de cold observable
  getPost(): Observable<Post> {
    return this.http.get<Post>('https://jsonplaceholder.typicode.com/posts/1');
  }

  //* Ejemplo de hot observable
  getMsg(): Observable<string> {
    return this.msg.asObservable();
  }

  //? cambia el valor del mensaje
  set editMsg(newMsg: string) {
    this.msg.next(newMsg);
  }
}
