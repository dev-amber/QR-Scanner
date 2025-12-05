import mongoose from "mongoose"


const connectDB=async()=>{
   try {
  const con= await mongoose.connect(process.env.MONGO_URL)
 console.log(`MongoDB Connected: ${con.connection.host}`)

   } catch (error) {
    console.log(error);
   }
}


export default connectDB;