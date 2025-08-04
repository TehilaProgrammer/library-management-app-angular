import { Type_User } from "./Type_User.model";

export class SignUpModel{
    fullName!:string;
    email!:string;
    password!:string;
    userType!:Type_User;
    numOfChildren?:number;
}