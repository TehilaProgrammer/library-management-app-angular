import { Routes } from '@angular/router';
import { SignInComponent } from './Components/Client/sign-in/sign-in.component';
import { SignUpComponent } from './Components/Client/sign-up/sign-up.component';
import { BooksComponent } from './Components/Book/books/books.component';
import { OrderListComponent } from './Components/Order/orders/orders.component';
import { PickUpOrderComponent } from './Components/Order/pick-up-order/pick-up-order.component';
import { OrderReturnComponent } from './Components/Order/order-return/order-return.component';
import { HomeComponent } from './Components/home/home.component';

export const routes: Routes = [
    {path:'',component:HomeComponent},
    {path:'signUp',component:SignUpComponent },
    {path:'login',component:SignInComponent},
    {path:'listBooks', component:BooksComponent},
    {path:'orderList',component:OrderListComponent},
    {path:"trackOrder",component:PickUpOrderComponent},
    {path:'orderReturn',component:OrderReturnComponent}

];
