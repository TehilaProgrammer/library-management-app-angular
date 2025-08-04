import { Book } from "./Book.model";

export class Category{
    id!:number;
    name!:string;
    books!:Book[];
}