import mongoose from 'mongoose';

const connectToMongoDB = async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/luna-stories");
        console.log("Connected to MongoDB");

    }
    catch(err){
        console.log("Error connecting to MongoDB",err);

    }
}
export default connectToMongoDB;