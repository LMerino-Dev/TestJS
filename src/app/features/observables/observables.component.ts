import { Component } from '@angular/core';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { AppDataService } from '../../core/services/app-data.service';
import { Observable } from 'rxjs';
import { Post } from '../../core/interfaces/post';
import { AsyncPipe } from '@angular/common';
import { SubComponentComponent } from './sub-component/sub-component.component';

@Component({
  selector: 'app-observables',
  imports: [NavbarComponent, AsyncPipe, SubComponentComponent],
  templateUrl: './observables.component.html',
  styleUrl: './observables.component.scss',
})
export class ObservablesComponent {
  public postData$!: Observable<Post>; //** Definiendo el observable
  public subjectMsg$!: Observable<string>; //** Definiendo el observable para hot observable

  constructor(private appDataServ: AppDataService) {
    this.postData$ = this.appDataServ.getPost(); //?? Ejemplo de cold observable
    this.subjectMsg$ = this.appDataServ.getMsg(); //?? Ejemplo de hot observable
  }

  //* Actualiza el valor del mensaje
  updateMsg(newMsg: string) {
    this.appDataServ.editMsg = newMsg;
  }
}
