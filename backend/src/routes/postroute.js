import express from "express";
import * as postcontroller from '../controllers/postcontroller.js'
import identifyuser from '../middleware/authmiddleware.js'
import multer from "multer";
import { unlikepostcontroller } from "../controllers/postcontroller.js";
import { likepostcontroller } from "../controllers/postcontroller.js";
const upload = multer({ storage: multer.memoryStorage() })

const postrouter = express.Router()

postrouter.post('/', upload.single("image"), identifyuser, postcontroller.createpost);

postrouter.get('/', identifyuser, postcontroller.getpostclr);

//return the detail of specific post with id and also check the post belong to the user that the request came from
postrouter.get('/details/:postid', identifyuser, postcontroller.getpostdetail);


postrouter.post('/like/:postid', identifyuser, likepostcontroller)
postrouter.post('/unlike/:postid', identifyuser, unlikepostcontroller)

postrouter.get('/feed', identifyuser, postcontroller.getpostcontroller)



export default postrouter