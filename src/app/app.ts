import { Component, signal, TemplateRef } from '@angular/core';
import { Users } from './users/users';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MenuHeader } from './components/menu-header/menu-header';

@Component({
  selector: 'app-root',
  imports: [Users,CommonModule,NgbModule, MenuHeader],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('crud-angular');

  constructor() {}

}
