const mongoose = require("mongoose");

const Post = require("../model/postModel");

exports.createPost = async (req,res) => {
    try{
        const {title,body,user} = req.body;
        const post = await Post.create({
            title,
            body,
            user
        });
          res.status(200).json({
        success:true,
        post,
        messgae:"post created successfully"
    })
    }
    catch(error){
        console.log(error);
        console.error(error);
        res.status(500).json({
            messgae:"post creation failed",
            success:false,
        })
    }
}


exports.getAllPost = async (req,res) => {
    try{
       const post = await Post.find();
       res.status(200).json({
        success:true,
        post,
        message:"all ppost are here"
       })
       
    }
    catch(error){
         console.log(error);
         console.error(error);
         res.staus(404).json({
            success:false,
            message:"no post available"
         })
    }
}


exports.getPostByID = async(req,res) => {
    try{
        const{id} =req.params;
        const post = await Post.findById(id);
        if(!post){
            res.status(404).json({
                success:false,
                message:"no post available with this id ",
            });
        }
        res.status(200).json({
            success:true,
            post,
            message:`here your post with this${id}`
        })
        
    }
    catch(error){
        console.log(error);
        console.error(error);
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        });
    }
}


exports.updatePost = async(req,res) => {
    try{
      const {title,body} = req.body;
      const{id} = req.params;
      const updatedpost = await Post.findByIdAndUpdate(id,{
        title,
        body,
      },{new:true});
      if(!updatedpost){
        res.staus(404).json({
            success:false,
           message:`no post available with this id:${id}`,
        })
      }
      res.status(200).json({
        success:true,
        updatedpost,
        message:" update  post successfully"
      })
    }
    catch(error){
         console.log(error);
        console.error(error);
        res.status(500).json({
        success:false,
        message:"Internal Server Error"
    });
}
}


exports.deletePost = async (req,res) => {
      try{
       const{id} = req.params;
       const post = await Post.findByIdAndDelete(id);
       if(!post){
        return res.status(404).json({
           success:false,
           message:`no post available with this id:${id}`,
        })
      }
      res.status(200).json({
        success:true,
        message:" delete post successfully"
      })
    }

      catch(error){
          console.log(error);
        console.error(error);
        res.status(500).json({
        success:false,
        message:"Internal Server Error"
        });
      }
}