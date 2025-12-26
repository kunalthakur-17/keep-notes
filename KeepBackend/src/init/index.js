const mongoose = require("mongoose")
const Keep = require("../models/Keep_Model")
const KeepSchema = require("../init/database")

const mongoose_url = "mongodb://localhost:27017/keep"
const connectDB = async () => {
    try {
        await mongoose.connect(mongoose_url)
        console.log("Connected to MongoDB")
    } catch (error) {
        console.log(error)
    }
}

const initDB = async () => {
    try {
        await connectDB();
        await Keep.deleteMany({});
        const modifiedData = KeepSchema.data.map(listing => ({
            ...listing,
        }));
        await Keep.insertMany(modifiedData);
        console.log("Data was initialized");
        mongoose.connection.close();
    } catch (error) {
        console.log("Error initializing database:", error);
        mongoose.connection.close();
    }
}

initDB()