import mongoose from "mongoose";

const racketSchema = new mongoose.Schema({
    name: { type: String, required: true },
    brand: { type: String, required: true },
    sport: { type: String, required: true },
    price: { type: Number, required: true },
    weight: { type: Number },
    level: { type: String },
    description: { type: String }
});

export const Racket = mongoose.model("Racket", racketSchema);