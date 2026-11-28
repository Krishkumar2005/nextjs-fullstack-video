import { Connection } from "mongoose";

declare global {
    var mongoose : {
        connect: Connection | null;
        promise: Promise<Connection> | null;
    }
}

export {} // this is syntax to tell node ecosystem, Ki mere pass mongoose variable bhi hai isko bhi lelo, apne global me

// ye global node me already exist hota hai, to isko liya and usme kuch aur variable declare kar diye