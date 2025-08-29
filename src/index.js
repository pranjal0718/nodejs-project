import express from 'express';

const app =express();
const PORT= process.env.PORT || 5000;

app.get("/" , (req, res)=> {
    res.status(200).json({sucess:true,message:"welcome to your first noe.js app"});

});

app.listen(PORT,()=>{
    console.log("server is running on port 4000");
});