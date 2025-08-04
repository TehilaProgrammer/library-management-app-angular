import { Book } from "./Book.model";
import { Client } from "./Client.model";
import { Status_Invatition } from "./Status_Invatition.model";

export class Order{
    id!:number
    dateTime!:Date;
    status!:Status_Invatition;
    clientId!:number;
    client?:Client;
    books?:Book[];
}