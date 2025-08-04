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
  filteredBooks: Book[] = [];
  selectedBooks: Book[] = [];
  searchTerm: string = '';
  orderSuccess: boolean = false;
  currentUser: Client|null =null;
  remainingBook: number=0;

  order: Order = {
    id:-1,
    dateTime: new Date(),
    status: 1,
    clientId: -1,
  }

  constructor(
    private bookService: BookService,
    private orderService: OrderService,
    private authService: AuthServiceService,
  ) {this.currentUser=authService.getCurrentClient();
    console.log(this.currentUser);   
    if (this.currentUser&&this.currentUser!.maxBook) {
      this.remainingBook=(this.currentUser!.maxBook! - this.currentUser!.numOfBook)|0;
      this.order.clientId=this.currentUser!.id;
    } 
  }

  ngOnInit(): void {
    this.loadBooks();
  }

  getImageExtension(imageUrl: string): string {
    if (!imageUrl) return 'jpeg'; 
    const extension = imageUrl.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'png':
        return 'png';
      case 'gif':
        return 'gif';
      case 'jpg':
      case 'jpeg':
        return 'jpeg';
      default:
        return 'jpeg'; 
    }
  }

  loadBooks(): void {    
    this.bookService.getBooks().subscribe({
      next: (data)=> {
        this.books = data.map((book) => ({
          ...book,
          fileImage: book.fileImage
            ? `data:image/${this.getImageExtension(book.imageUrl)};base64,${book.fileImage}`
            : null,
        }));
        this.filteredBooks = this.books;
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
      book.name.toLowerCase().includes(term) 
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
    console.log(this.selectedBooks);
    this.orderService.addOrder(this.order,this.selectedBooks).subscribe({
      next: () => {
        this.orderSuccess = true;
        this.selectedBooks = [];
        this.loadBooks();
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
