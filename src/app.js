const express = require('express');
const app = express();
const connectDB = require("./config/database");
const User = require("./models/user")

app.use(express.json());

app.post("/signup", async (req,res) =>{
    const user = new User(req.body);
    try{
        await user.save();
        res.send("Added to database successfully!");
    }catch(err){
        res.status(400).send("Error saving user" + err.message);
    }       
});


connectDB()
        .then(()=>{
            console.log("Database connection established..");
            app.listen(7777,()=>{
                console.log('app is listening on port 7777');
            });
        })
        .catch((err)=>{
            console.error("Database cann't be connected!!");
        });


