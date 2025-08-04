import { Component, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Order } from '../../../Models/Order.model';
import { OrderService } from '../../../Service/order.service';
import { AuthServiceService } from '../../../Service/auth.service';
import { Status_Invatition } from '../../../Models/Status_Invatition.model';
import { Client } from '../../../Models/Client.model';
import { PickUpOrderComponent } from '../pick-up-order/pick-up-order.component';
import { Book } from '../../../Models/Book.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [PickUpOrderComponent, CommonModule, RouterModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})

export class OrderListComponent implements OnInit {
  orders: Order[] = [];
  isLibrarian: boolean = false;
  currentUser: Client | null = null
  orderToPickUp!: Order;
  isPickUp: boolean = false;
  status:number=3;

  statusTitles: { id: number; title: string; orders: Order[] }[] = [
    { id: 1, title: 'Waiting for Librarian', orders: [] },
    { id: 3, title: 'Waiting for Customer', orders: [] },
  ];

  constructor(
    private orderService: OrderService,
    private authService: AuthServiceService,
    private router: Router
  ) {
  }


  ngOnInit(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      this.currentUser = this.authService.getCurrentClient();
      if (this.currentUser?.userType == 4) {
        this.isLibrarian = true;
      }
      console.log(this.isLibrarian);
      this.loadOrders();
    }
  }

  loadOrders(): void {
    if (this.isLibrarian) {
      this.orderService.getOrder().subscribe({
        next: Orders => {
          console.log(Orders);         
          this.statusTitles.forEach(st => st.orders = []);
          this.orders = Orders.filter(order => order.status == 1 || order.status == 3||order.status==6);
          this.orders.forEach(order => {
            const status = this.statusTitles.find(st => st.id === order.status);
            if (status) {
              status.orders.push(order);
            }
          });
        },
        error: error => {
          console.log(error);
        }
      });
    }
    else {
      this.orderService.getByClientId(this.currentUser?.id || 0).subscribe({
        next: Orders => {
          this.orders = Orders;
          console.log(this.orders);
          
        },
        error: error => {
          console.log(error);
        }
      })
    }

  }

  collectedByCustomer(order: Order) {
    order.status=6;
    this.orderService.updateOrder(order.id, order).subscribe({
      next: (res) => {
        this.loadOrders();
      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  pickUpOrder(order: Order) {
    order.status=2;
    this.orderService.updateOrder(order.id, order).subscribe({
      next: (res) => {
        console.log(res);
        this.orderToPickUp = res;
        this.isPickUp = true;
      },
      error: (error) => {
        console.log("hi am hear");
        console.log(error);
      }
    })
  }

  onOrderUpdated() {
    this.loadOrders();
  }

  onIsPickUpChanged(updatedIsPickUp: boolean): void {
    this.isPickUp = updatedIsPickUp;
  }
}

