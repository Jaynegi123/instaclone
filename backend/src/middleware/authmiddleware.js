import jwt from 'jsonwebtoken'


async function checkuser(req, res, next) {
    const token = req.cookies.token

    if (!token) {
        res.status(401).json({
            message: "token not provoded,unAuthorized access"
        })
    }

    let decoded = null;

    try {
        decoded = jwt.verify(token, process.env.jwt_secret);
    } catch (err) {
        return res.status(401).json({
            message: "user not authorized"
        });
    }
    req.user = decoded
    next()
}
export default checkuser