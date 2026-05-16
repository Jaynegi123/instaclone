import mongoose from "mongoose";


const userschema = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, "username name already exist"],
        require: [true, "user name is required"]
    },
    email: {
        type: String,
        unique: [true, "email already exist"],
        require: [true, "email is required"]
    },
    password: {
        type: String,
        require: [true, "enter password"],
        select: false
    },
    bio: String,
    profileimage: {
        type: String,
        default: "https://ik.imagekit.io/vzfvrhybj/unknown%20image.jpg?updatedAt=1772090662582"
    }
})

const usermodel = new mongoose.model("user", userschema);

export default usermodel