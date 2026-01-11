import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// import the customer component first
import { Customer } from './customer/customer'; 


@Component({
  selector: 'app-root',

  // write the imports that is the component name here
  imports: [Customer],
  templateUrl: './app.html',
  //template:`<h1>Good morning...</h1><br/> {{title}}`,
  styleUrl: './app.css'
})


export class App {
  //protected readonly title = signal('firstDemo');
  title:string="Angular Demo 1";
}
