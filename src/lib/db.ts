import mongoose from "mongoose";

type ConnectionObject = {
    isConnected?: Number
}

const Connection:ConnectionObject = {}

async function dbConnect():Promise<void> {
    if(Connection.isConnected){
        console.log("Already Connected to Database")
        return
    }
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI || "",{})

        Connection.isConnected = conn.connections[0].readyState

        console.log("Database connected succefully")
    } catch (error) {
        console.log("Database Connection failed")
        process.exit(1)
    }
}

export default dbConnect;