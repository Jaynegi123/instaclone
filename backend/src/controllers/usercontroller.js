import followmodel from "../models/followmodel.js";
import usermodel from "../models/userschema.js";

export default async function followcontroller(req, res) {
    const followerUsername = req.user.username;
    const followeeUsername = req.params.username;

    if (followeeUsername === followerUsername) {
        return res.status(400).json({
            message: "You cannot follow yourself"
        });
    }

    const userExists = await usermodel.findOne({
        username: followeeUsername
    });

    if (!userExists) {
        return res.status(404).json({
            message: "User you are trying to follow does not exist"
        });
    }

    const isAlreadyFollowing = await followmodel.findOne({
        follower: followerUsername,
        following: followeeUsername,
    });

    if (isAlreadyFollowing) {
        return res.status(200).json({
            message: `You are already following ${followeeUsername}`,
            follow: isAlreadyFollowing
        });
    }

    const followRecord = await followmodel.create({
        follower: followerUsername,
        following: followeeUsername
    });

    return res.status(201).json({
        message: `You are now following ${followeeUsername}`,
        follow: followRecord
    });
}

export async function unfollowuser(req, res) {
    const followusername = req.user.username;
    const followee = req.params.username;

    const isuserfollowing = await followmodel.findOne({
        follower: followusername,
        following: followee
    });

    if (!isuserfollowing) {
        return res.status(200).json({
            message: `you are not following ${followee}`
        });
    }

    await followmodel.findByIdAndDelete(isuserfollowing._id);

    return res.status(200).json({
        message: `unfollowed ${followee} successfully`
    });
}