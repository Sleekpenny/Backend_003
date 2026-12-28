import "dotenv/config"; 
import mongoose from 'mongoose'

if(!process.env.MONGODB_URI) {
    throw new Error('Database can not be reached, URI is not defined')
}

const connectDB  = async() => {
    try {
        await mongoose.connect(process.env.MONGODB_URI,  { serverSelectionTimeoutMS: 15000 });
    } catch (e) {
        console.error({message: `${e}`});
        process.exit(1);
    }
}

export default connectDB;