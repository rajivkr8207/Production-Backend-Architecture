import mongoose from "mongoose"




const ConnectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        .then(()=>{
            console.log('MONGODB IS CONNECTED SUCCESSFULLY');
        })
    } catch (error) {
        console.error('mongodb connection error', error);
        process.exit(1)
    }
}


export default ConnectDB;