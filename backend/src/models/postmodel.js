import mongoose from "mongoose";

const postcreate = new mongoose.Schema({
    caption: {
        type: String,
        default: ""
    },
    image: {
        type: String,
        required: [true, "image url required"]
    },
    users: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: [true, "user id is required"]

    }

})
const postmodel = mongoose.model("posts", postcreate)

export default postmodel