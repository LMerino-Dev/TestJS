import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AppDataService } from '../../core/services/app-data.service';
import { Post } from '../../core/interfaces/post';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { SubComponentComponent } from './sub-component/sub-component.component';

@Component({
  selector: 'app-observables',
  imports: [NavbarComponent, AsyncPipe, SubComponentComponent, FormsModule],
  templateUrl: './observables.component.html',
  styleUrl: './observables.component.scss',
})
export class ObservablesComponent {
  public msg: string = ''; //** Variable para el mensaje
  public postData$!: Observable<Post>; //** Definiendo el observable
  public subjectMsg$!: Observable<string>; //** Definiendo el observable para hot observable

  constructor(private appDataServ: AppDataService) {
    this.postData$ = this.appDataServ.getPost(); //?? Ejemplo de cold observable
    this.subjectMsg$ = this.appDataServ.getMsg(); //?? Ejemplo de hot observable
  }

  //* Actualiza el valor del mensaje
  updateMsg() {
    this.appDataServ.editMsg = this.msg;
  }
}
