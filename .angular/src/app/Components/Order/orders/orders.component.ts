import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Order } from '../../../Models/Order.model';
import { OrderService } from '../../../Service/order.service';
import { AuthServiceService } from '../../../Service/auth.service';
import { Status_Invatition } from '../../../Models/Status_Invatition.model';
import { Client } from '../../../Models/Client.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})

export class OrderListComponent implements OnInit {
  orders: Order[] = [];
  isLibrarian: boolean = false;
  currentUser: Client|null=null

  constructor(
    private orderService: OrderService,
  ) {  
  }

  
ngOnInit(): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUser = JSON.parse(storedUser);
    }
    console.log(this.currentUser);
    if(this.currentUser?.userType==4){
      this.isLibrarian=true;
    }
    this.loadOrders();
    
  }
}
  loadOrders(): void {
    this.orderService.getOrder().subscribe({
      next: Orders => {
        if(this.isLibrarian){
          this.orders = Orders.filter(order => order.status == 1);
        }
        else{
          //לעשות בC# פונקציה של לקבל הזמנות לפי ID
          this.orders=Orders;
        }
        console.log(Orders);
      },
      error: error => {
        console.log(error);
      }
    });
  }

  // processOrder(order: Order): void {
  //   this.orderService.updateOrderStatus(order.id, 'processing').subscribe(() => {
  //     this.orderService.generateCollectionRoute(order.id).subscribe(route => {
  //       order.route = route;
  //       this.loadOrders();
  //     });
  //   });
  // }

  // markAsReady(order: Order): void {
  //   this.orderService.updateOrderStatus(order.id, 'ready').subscribe(() => {
  //     this.loadOrders();
  //   });
  // }

  // completeOrder(order: Order): void {
  //   this.orderService.updateOrderStatus(order.id, 'completed').subscribe(() => {
  //     this.loadOrders();
  //   });
  // }
}

