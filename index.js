const express = require("express");
const app = express();


require("dotenv").config();

PORT = process.env.PORT || 3000

app.use(express.json());

const Blogs = require('./routes/blogs');
app.use("/api/v1",Blogs);


app.get("/",(req,res)=>{
    res.send ("<h1>hello jii</h1>")
});


const dbConnect = require("./config/dbConnect");
dbConnect();

app.listen(PORT,()=>{
    console.log(`App Started at Port ${PORT}`);
});


