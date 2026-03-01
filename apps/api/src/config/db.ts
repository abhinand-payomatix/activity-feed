import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        console.log("URI:", process.env.MONGO_URI);
        const uri = process.env.MONGO_URI || "mongodb+srv://abhinand8413:wENt2Nlfs6LJB9ED@cluster0.rsr3ziu.mongodb.net/";
        await mongoose.connect(uri);
        console.log("Mongo connected");
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};