import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { HomeTestComponent } from './apis/components/home-test/home-test.component';

@Component({
  selector: 'my-app',
  imports: [HomeTestComponent],
  template: `
    <app-home-test></app-home-test>
  `,
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App);
