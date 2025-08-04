import { Routes } from '@angular/router';
import { SignInComponent } from './Components/Client/sign-in/sign-in.component';
import { SignUpComponent } from './Components/Client/sign-up/sign-up.component';
import { BooksComponent } from './Components/Book/books/books.component';
import { OrderListComponent } from './Components/Order/orders/orders.component';

export const routes: Routes = [
    {path:'',component:SignInComponent},
    {path:'signUp',component:SignUpComponent },
    {path:'login',component:SignInComponent},
    {path:'listBooks', component:BooksComponent},
    {path:'orderList',component:OrderListComponent}
];
