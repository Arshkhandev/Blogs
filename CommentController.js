const Post = require("../model/postModel");
const Comment = require("../model/commentModel");

exports.comments = async (req, res) => {
  try {
    const { id } = req.params;      
    const { userid, commentText } = req.body; 

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: "No post found with this id",
      });
    }

    const newComment = await Comment.create({
      post: id,
      user: userid,
      text: commentText,
    });

    post.comment.push(newComment._id);
    await post.save();

    res.status(200).json({
      success: true,
      message: "Comment added successfully",
      data: newComment,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
