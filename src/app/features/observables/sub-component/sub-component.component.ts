import { Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { AppDataService } from '../../../core/services/app-data.service';

@Component({
  selector: 'app-sub-component',
  imports: [AsyncPipe],
  templateUrl: './sub-component.component.html',
  styleUrl: './sub-component.component.scss',
})
export class SubComponentComponent {
  public subjectMsg$!: Observable<string>; //** Definiendo el observable para hot observable

  constructor(private appDataServ: AppDataService) {
    this.subjectMsg$ = this.appDataServ.getMsg(); //?? Ejemplo de hot observable
  }
}
