import {Category} from "./Category.model"
import { Order } from "./Order.model";
import { Node } from "./Node.model";
export class Book{
   id!:number;
   name!:string;
   description!:string;
   author!: string;
   categotyId!: number;
   category!: Category;
   orderId1?: number;
   order?:Order;
   numShelf!:number;
   status!:boolean;
   nodeId!:number;
   node!:Node;
   imageUrl!:string|'library_angular/public/aaa.jpg';
}

