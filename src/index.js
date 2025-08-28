import express from 'express';

const app =express();

app.get("/" , (req, res)=> {
    res.status(200).json({sucess:true,message:"welcome to your first noe.js app"});

});

app.listen(4000,()=>{
    console.log("server is running on port 4000");
});