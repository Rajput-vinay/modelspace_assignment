
import mongoose from "mongoose";

const dbConnect = async () => {
    try {
        const db = await mongoose.connect(process.env.MONGO_URI);

        console.log(`MongoDB Connected: ${db.connection.host}`);

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

export default dbConnect;
