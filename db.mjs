import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

//DB configarations
const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.DATABASE)
        console.log('Connected to mongo db successfully..')
    }catch(error) {
        console.error('mongo db connection error;',error);
        process.exit(1);
    }
}

export default connectDB;