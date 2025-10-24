const Post = require("../model/postModel");
const Like = require("../model/likeModel");

exports.likePost = async (req, res) => {
  try {
    const { id } = req.params;          
    const { userId } = req.body;       

   
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: "No post found with this id",
      });
    }

   
    const alreadyLiked = post.like.includes(userId);

    if (alreadyLiked) {
      post.like.pull(userId);
      await post.save();
      return res.status(200).json({
        success: true,
        message: "Post unliked successfully",
        data: post,
      })
    } else {
      post.like.push(userId);
      await post.save();
      return res.status(200).json({
        success: true,
        message: "Post liked successfully",
        data: post,
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
