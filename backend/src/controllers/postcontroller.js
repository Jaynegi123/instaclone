// postcontroller.js
import postmodel from '../models/postmodel.js'
import { ImageKit } from '@imagekit/nodejs/client.js'
import { toFile } from '@imagekit/nodejs/index.js'
import { Router } from 'express'
import likemodel from '../models/likemodel.js'
import jwt, { decode } from 'jsonwebtoken'


const imagekit = new ImageKit({
    privateKey: 'private_9y0pblMXnTsXEyRv3JbRhGuDU/I='
})


export async function createpost(req, res) {


    const file = await imagekit.files.upload({
        file: await toFile(Buffer.from(req.file.buffer), 'file'),
        fileName: "image",
        folder: "cohort-2"
    })

    const post = await postmodel.create({
        caption: req.body.caption,
        image: file.url,
        users: req.user.id
    })
    res.status(201).json({
        message: "post created successfully",
        post
    })
}

export async function getpostclr(req, res) {


    const userid = req.user.id

    const posts = await postmodel.find({
        users: userid
    });

    res.status(200).json({
        message: "post fetched",
        posts
    });
}

export async function getpostdetail(req, res) {

    const userid = req.user.id
    const postid = req.params.postid

    const post = await postmodel.findById(postid)

    if (!post) {
        return res.status(404).json({
            message: "post not found"
        })
    }

    const invaliduser = post.users.toString() === userid

    if (!invaliduser) {
        return res.status(403).json({
            message: "forbidden content"
        })
    }

    return res.status(200).json({
        message: "post fetched successfully",
        post
    })
}
export async function likepostcontroller(req, res) {
    const userid = req.user.id;
    const postid = req.params.postid;

    console.log("params:", req.params);
    console.log("postid:", postid);

    const post = await postmodel.findById(postid);

    if (!post) {
        return res.status(404).json({
            message: "post not found"
        });
    }

    const like = await likemodel.create({
        post: postid,
        user: userid
    });

    return res.status(200).json({
        message: "post liked successfully",
        like
    });
}
export async function getpostcontroller(req, res) {

    const user = req.user

    const posts = await Promise.all(
        (await postmodel.find().populate("users").sort({ _id: -1 }).lean())
        .map(async(post) => {

            const isliked = await likemodel.findOne({
                user: user.id,
                post: post._id
            })

            post.isliked = Boolean(isliked)
            return post
        })
    )



    res.status(200).json({
        "message": "post fetched sucessfully",
        posts
    })
}
export async function unlikepostcontroller(req, res) {
    const postid = req.params.postid

    const userid = req.user.id

    const isliked = await likemodel.findOne({
        post: postid,
        user: userid
    })
    if (!isliked) {
        return res.status(404).json({
            "message": "post not liked by user"
        })
    }
    await likemodel.findOneAndDelete({ _id: isliked._id })
    return res.status(200).json({
        message: "post unliked"
    })

}