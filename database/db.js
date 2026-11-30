import mongoose from "mongoose";
import dotenv from 'dotenv';
import dns from 'dns';

dotenv.config();

const connectdb = async()=>{
    try{
        dns.setServers(['8.8.8.8', '1.1.1.1']);
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Mongodb connected successfully!");
    }
    catch(error){
        console.log(error);
    }
}

export default connectdb;