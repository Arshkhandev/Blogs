const User = require("../model/userModel");
const bcrypt = require("bcrypt");

exports.RegisterUSer = async(req,res) => {
    try{
      const {name,email,password} = req.body;
      const existingUser = await User.findOne({email});
     if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }



    const hashpassword = await bcrypt.hash(password,10);

      const NewUSer = await User.create({
        name,
        email,
        password:hashpassword
      });
      
    res.status(201).json({
      success: true,
      user: { id: NewUSer._id, name: NewUSer.name, NewUSer: User.email },
      message: "User registered successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Registration failed" });
  }
};


exports.allUser= async(req,res) => {
  try{
     const Alluser = await User.find({});
     if(!Alluser || Alluser.length === 0){
      return res.status(404).json({
        success:false,
        message:"No user are registered"
      });
     }
      res.status(200).json({
        success:true,
        message:"All User are Here",
        data:Alluser,
      })
  }
  catch(error){
   console.log(error);
   console.error(error);
   res.status(500).json({
     success:false,
     message:"Internal server error",
   })
  }
}



exports.getUSerByEmail = async(req,res) => {
  try{
      const{id} = req.params;
      const user = await User.findById(id);
       if(!user){
      return res.status(404).json({
        success:false,
        message:"No user are registered with this id"
      });
     }
    res.status(200).json({
        success:true,
        message:"User are Here",
        data:user,
      })
  }
  catch(error){
   console.log(error);
   console.error(error);
   res.status(500).json({
     success:false,
     message:"Internal server error",
   })
  }
}


