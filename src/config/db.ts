import mongoose from "mongoose";

const connectDb = async () => {
    try {
        const mongoUri = process.env.MONGO_URI;
        const dbName = process.env.DB_NAME;
        if (!mongoUri) {
            throw new Error("MONGO_URI is missing");
        }
        if (!dbName) {
            throw new Error("DB_NAME is missing");
        }

        const conn = await mongoose.connect(mongoUri, {
            dbName,
        });
    
          console.log(`✅ MongoDB Connected: ${conn.connection.host}`);

    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("❌ MongoDB Connection Error:", message);

    // exit process if DB fails
    process.exit(1)
    }
}

export default connectDb;