import mongoose from "mongoose";

const connectDb = async () => {
    if (!process.env.MONGO_URI) {
        console.error("Error: MONGO_URI is not defined in .env file");
        process.exit(1);
    }

    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true, // recommended to avoid warnings
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return conn;
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
};

export default connectDb;
