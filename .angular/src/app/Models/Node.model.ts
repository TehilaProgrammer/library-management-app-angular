import { Book } from "./Book.model";

export class Node{
    id!:number;
    upId?:number;
    up!:Node;
    downId?:number;
    down!:Node;
    rightId?:number;
    right!:Node;
    leftId?:number;
    left!:Node;
    numRow!:number;
    numCol!:number;
    books?:Book[];
    categoryLeft!:String;
    categoryRight!:string;
    bookcase!:boolean;
    color!:string;
    numOfNodes!:number;
}