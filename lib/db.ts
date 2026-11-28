import mongoose from "mongoose";


const MONGODB_URI = process.env.MONGODB_URI!;

if(!MONGODB_URI){
    throw new Error("Please define mongo_uri in env variables")
}

let cached = global.mongoose 

if(!cached){
    cached = global.mongoose = {connect: null, promise: null}
}

export async function connectToDatabase(){
    if(cached.connect){
        return cached.connect
    }

    //not connected and promise bhi nhi gya hai for connection
    if(!cached.promise){

        //mainly use in production
        const opts = {
            bufferCommands: true,//take db operation in queue until db connection establish
            maxPoolSize: 10 // it means how many db connection call will be happen at a time
        }

        mongoose
        .connect(MONGODB_URI, opts)
        .then(() => mongoose.connection)
    }

    try {
        cached.connect = await cached.promise
        
    } catch (error) {
        cached.promise = null 
        console.log("DB Errrr : ", error)
        throw error
    }

    return cached.connect
}