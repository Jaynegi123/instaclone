import mongoose from "mongoose";

const likeschema = new mongoose.Schema({
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "posts",
        required: [true, "post id is required to create post"]
    },
    user: {
        type: String,
        required: [true, "username is required to like"]
    },
}, {
    timestamps: true
});

likeschema.index({ post: 1, user: 1 }, { unique: true });

const likemodel = mongoose.model("like", likeschema);

export default likemodel;