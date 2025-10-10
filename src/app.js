const express = require('express');
const app = express();
const connectDB = require("./config/database");
const User = require("./models/user")
app.use(express.json());

//make get user by emailId /user
//make get api /feed
//use findOne 
app.get("/user",async (req,res)=>{
    const userEmail = req.body.emailId;
    try{
        const users = await  User.find({emailId : userEmail});
        if(users.length === 0){
            res.status(400).send("User does not exist!");
        }else{
            res.send(users);
        }
    }catch(err){
        res.status(400).send("Something went wrong!");
    }
});

app.get("/feed", async (req,res) =>{
      
    try{
        const users = await User.find();
        if(users.length === 0){
            res.status(400).send("No user found!");
        }else{
            res.send(users);
        }   
    }catch(err){
            res.status(400).send("Something went wrong!");
    }
});

app.post("/signup", async (req,res) =>{
    const user = new User(req.body);
    try{
        await user.save();
        res.send("Added to database successfully!");
    }catch(err){
        res.status(400).send("Error saving user" + err.message);
    }       
});

app.get("/select/one", (req,res) =>{
    const userEmail = req.body.emailId;
    const user = User.findOne({emailId: userEmail});
    try{
        res.send(user);
    }catch(err){
        res.status(400).send("Something went wrong!");
    }
});
//Delete Api
app.delete("/delete/user", async (req,res) =>{
    const userId = req.body.userId;
    try{
        await User.findByIdAndDelete(userId);
        res.send("User deleted successfully!");
    }catch(err){
        res.status(400).send("User not found!");
    }
});

// Update Api
app.patch("/update/user", async (req,res) =>{
    const userId = req.body.userId;
    const data = req.body;
    
    try{
        await User.findByIdAndUpdate({_id: userId}, data);
        if(!userId){
            res.send("User not found!");
        }else{
            res.send("Data updated successfully!");
        }
    }catch(err){
        res.status(500).send("Something went wrong!");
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


