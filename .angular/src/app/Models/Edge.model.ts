import { Book } from "./Book.model";

export class Edge{
    n!:Node;
    dist!:number;
    book!:Book;
    restoration!:Node[];
}