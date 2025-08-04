import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Book } from '../../../Models/Book.model';
import { BookService } from '../../../Service/book.service';
import { OrderService } from '../../../Service/order.service';
import { Order } from '../../../Models/Order.model';
import { Client } from '../../../Models/Client.model';
import { AuthServiceService } from '../../../Service/auth.service';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './books.component.html',
  styleUrl: './books.component.css'
})
export class BooksComponent {
  books: Book[] = [];
  temp: number[] = [1, 2, 3, 4, 5, 6, 4, 5];
  filteredBooks: Book[] = [];
  selectedBooks: Book[] = [];
  searchTerm: string = '';
  orderSuccess: boolean = false;
  currentUser: Client = JSON.parse(localStorage.getItem('currentUser') || "");
  remainingBook: number = this.currentUser.maxBook - this.currentUser.numOfBook | 0;

  order: Order = {
    dateTime: new Date(),
    status: 1,
    clientId: 1,
    client: new Client,
    books: []
  }

  constructor(
    private bookService: BookService,
    private orderService: OrderService,
    private authService: AuthServiceService,

  ) {
  }

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.bookService.getBooks().subscribe({
      next: books => {
        this.books = books;
        this.filteredBooks = books;
        console.log(this.filteredBooks[0]);
        console.log(this.filteredBooks[0].name);
      },
      error: error => {
        console.log(error);
      }
    });
  }


  filterBooks(): void {
    if (!this.searchTerm) {
      this.filteredBooks = this.books;
      return;
    }

    const term = this.searchTerm.toLowerCase();
    this.filteredBooks = this.books.filter(book =>
      book.author.toLowerCase().includes(term) ||
      book.name.toLowerCase().includes(term) ||
      book.category.name.toLowerCase().includes(term)
    );
  }

  toggleBookSelection(book: Book): void {
    if (book.status) return;

    const index = this.selectedBooks.findIndex(b => b.id === book.id);

    if (index === -1 && this.remainingBook > 0) {
      this.selectedBooks.push(book);
      this.remainingBook--;
    } else {
      this.selectedBooks.splice(index, 1);
      this.remainingBook++;
    }


  }

  isBookSelected(book: Book): boolean {
    return this.selectedBooks.some(b => b.id === book.id);
  }

  placeOrder(): void {
    if (this.selectedBooks.length === 0) return;

    const bookIds = this.selectedBooks.map(book => book.id);
    this.order.books = this.selectedBooks;


    this.orderService.addOrder(this.order).subscribe({
      next: () => {
        this.orderSuccess = true;
        this.selectedBooks = [];

        // Refresh books to update availability
        this.loadBooks();

        // Hide success message after 3 seconds
        setTimeout(() => {
          this.orderSuccess = false;
        }, 3000);
      },
      error: error => {
        console.error('Error placing order', error);
      }
    });
  }
}
