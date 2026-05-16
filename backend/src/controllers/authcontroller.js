import usermodel from '../models/userschema.js';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

async function registercontrollers(req, res) {
    const { username, email, password, bio, profileimage } = req.body;

    const isuserexist = await usermodel.findOne({
        $or: [{ username }, { email }]
    });

    if (isuserexist) {
        return res.status(409).json({
            message: "user exist"
        });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await usermodel.create({
        username,
        email,
        password: hash,
        bio,
        profileimage
    });

    const token = jwt.sign({ id: user._id, username: user.username },
        process.env.jwt_secret, {
            expiresIn: "1d"
        }
    );

    res.cookie("token", token, { httpOnly: true });

    res.status(201).json({
        message: "user registered successfully",
        user: {
            email: user.email,
            username: user.username,
            password,
            bio: user.bio,
            profileimage: user.profileimage
        }
    });
};
async function logincontroller(req, res) {
    const { username, email, password } = req.body;

    const user = await usermodel.findOne({
        $or: [{ username }, { email }]
    }).select("+password");

    if (!user) {
        return res.status(401).json({
            message: "user not found"
        });
    }
    const ispassword = await bcrypt.compare(password, user.password);

    if (!ispassword) {
        return res.status(401).json({
            message: "password is invalid"
        });
    }


    const token = jwt.sign({ id: user._id, username: user.username },
        process.env.jwt_secret, { expiresIn: "1d" }
    );

    res.cookie("token", token, { httpOnly: true });

    res.status(200).json({
        message: "user login successfully",
        user: {
            username: user.username,
            email: user.email,
            bio: user.bio,
            profile: user.profileimage
        }
    });
};

async function getmecontroller(req, res) {
    const userid = req.user.id
    const user = await usermodel.findById(userid)
    res.status(200).json({
        username: user.username,
        email: user.email,
        bio: user.bio,
        profileimage: user.profileimage
    })

}
export { registercontrollers, logincontroller, getmecontroller };