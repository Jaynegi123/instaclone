import mongoose from "mongoose";

const connectdb = () => {
    mongoose.connect(process.env.mongourl)
        .then(() => {
            console.log("mongodb connected");
        })
};

export default connectdb;