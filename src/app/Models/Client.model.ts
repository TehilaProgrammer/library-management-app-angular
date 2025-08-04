import { Order } from "./Order.model";
import { Type_User } from "./Type_User.model";

export class Client{
    id!:number;
    fullName!:string;
    email!:string;
    password!:string;
    userType!:Type_User;
    numOfChildren?:number;
    numOfBook!:number;
    maxBook!:number;
    invites?:Order[];
    

}