const mongoose = require("mongoose");

require("dotenv").config();

dbConnect = async() => {
    try{
     await mongoose.connect(process.env.MONGODB_URL);
     console.log("DB connected successfully");
    }
    catch(error){
     console.error(error);
     console.log("DB connection failed");
     process.exit(1);
    }
} 

module.exports = dbConnect;