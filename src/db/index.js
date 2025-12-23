import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connect = async () => {
    try {
        const connection = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log('\n MongoDB connected !! DB HOST: ${connection.connection.host}');
    } catch (error) {
        console.error("MONGODB connection FAILED", error);
        process.exit(1)
    }
}

export default connect;