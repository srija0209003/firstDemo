import { Component } from '@angular/core';
import { Products } from '../products/products';
import { Employee } from '../employee/employee';
@Component({
  selector: 'app-customer',
  imports: [Products,Employee],
  // add this standalone=true for new component
  standalone:true,
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer {
  custid:number=101;
  custname:string="Jack";
  city:string="Bangalore";
}
