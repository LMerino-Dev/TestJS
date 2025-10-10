import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface options {
  title: string;
  url: string;
}

@Component({
  selector: 'app-main-layout',
  imports: [CommonModule, RouterLink],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent {
  listOptions: options[] = [
    { title: 'Observable', url: '/observables' },
    { title: 'Decorators Test', url: '/decorators-test' },
  ];
}
