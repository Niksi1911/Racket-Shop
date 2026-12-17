import mongoose from "mongoose";
import { Racket } from "./models/RacketModel.js";
import { rackets } from "./data/rackets.js";

async function seed() {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/racketShop");
        console.log("Connected to MongoDB");

        await Racket.deleteMany({});
        console.log("Old rackets deleted");

        const inserted = await Racket.insertMany(rackets);
        console.log("Inserted " + inserted.length + " rackets");

    }catch(err){
        console.log("Seed je puko ! ",err)
    }finally{
        await mongoose.disconnect();
    }
    
}
seed();