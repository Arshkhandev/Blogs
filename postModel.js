const mongoose = require("mongoose");


const postSchema  = new mongoose.Schema({
       title:{
        type:String,
        required:true,
        maxlength:50
       },
       body:{
         type:String,
         maxlength:50,
         required:true
       },
       user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
       },
       like:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Like"
       },
    ],
       comment:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Comment"
       },
    ]
});

module.exports = mongoose.model("Post", postSchema);