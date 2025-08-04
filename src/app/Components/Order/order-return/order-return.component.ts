import { Component } from '@angular/core';
import { Book } from '../../../Models/Book.model';
import { OrderService } from '../../../Service/order.service';
import { Router, RouterModule } from '@angular/router';
import { BookService } from '../../../Service/book.service';
import { error, log } from 'console';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Order } from '../../../Models/Order.model';
import { AuthServiceService } from '../../../Service/auth.service';
import { PickUpOrderComponent } from '../pick-up-order/pick-up-order.component';

@Component({
  selector: 'app-order-return',
  standalone: true,
  imports: [PickUpOrderComponent, CommonModule, RouterModule, FormsModule],
  templateUrl: './order-return.component.html',
  styleUrl: './order-return.component.css'
})
export class OrderReturnComponent {
  email: string = '';
  books: Book[] = [];
  selectedBooks: Book[] = [];
  isPickUp: boolean = false;
  isReturn: boolean = true;
  isSend:boolean=false;

  order: Order = {
    id: -1,
    books: [],
    dateTime: new Date(),
    status: 5,
    clientId: -1,
  }

  constructor(
    private orderService: OrderService,
    private bookService: BookService,
    private router: Router,
    private authService: AuthServiceService,

  ) {
    this.order.clientId = authService.getCurrentClient().id;
  }

  submitEmail() {
    this.bookService.getBooksByClient(this.email).subscribe({
      next: (booksS) => {
        this.books = booksS;
        this.isSend=true;
      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  toggleBookSelection(book: Book): void {
    const index = this.selectedBooks.findIndex(b => b.id === book.id);

    if (index === -1) {
      this.selectedBooks.push(book);
    } else {
      this.selectedBooks.splice(index, 1);
    }
  }

  isBookSelected(book: Book): boolean {
    return this.selectedBooks.some(b => b.id === book.id);
  }

  placeOrder() {
    console.log(this.selectedBooks);

    this.order.books = this.selectedBooks;
    console.log(this.order);

    this.isPickUp = true;
  }

  onOrderUpdated() {
    this.bookService.updateBooksByOrder(this.selectedBooks).subscribe({
      next: () => {
        this.order.status = 5;
        this.router.navigate(['/orderList']);
      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  onIsPickUpChanged(updatedIsPickUp: boolean): void {
    this.isPickUp = updatedIsPickUp;
  }
  
}


