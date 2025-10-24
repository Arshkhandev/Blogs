const express = require("express");
const router = express.Router();

const {createPost,updatePost,getAllPost,getPostByID,deletePost} = require("../contoller/PostController");
const {RegisterUSer,allUser,getUSerByEmail} = require("../contoller/UserController");
const {likePost} = require("../contoller/LikeController");
const {comments} = require("../contoller/CommentController");

router.post("/createpost",createPost);
router.get("/getposts",getAllPost)
router.get("/getpost/:id",getPostByID)
router.put("/post/update/:id",updatePost)
router.delete("/post/delete/:id",deletePost)

router.post("/user/register", RegisterUSer);
router.get("/user/getusers",allUser);
router.get("/user/getusers/:id",getUSerByEmail);

router.put("/post/likes/:id",likePost);
router.put("/post/comment/:id",comments);

module.exports = router;