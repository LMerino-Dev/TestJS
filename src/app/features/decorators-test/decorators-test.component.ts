import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { customClassDecorator } from '../../core/decorators/custom-class.decorator';
import { customMethodDecorator } from '../../core/decorators/custom-method.decorator';

//* Implementacion del decorador
@customClassDecorator('MENSAJE DESDE DECORATOR TEST COMPONENT')
@Component({
  selector: 'app-decorators-test',
  imports: [NavbarComponent],
  templateUrl: './decorators-test.component.html',
  styleUrl: './decorators-test.component.scss',
})
export class DecoratorsTestComponent implements OnInit {
  ngOnInit(): void {
    this.great('ON INIT DECORATOR TEST COMPONENT');
  }
  @customMethodDecorator
  great(name: string) {
    return `HELLO ${name}`;
  }
}
