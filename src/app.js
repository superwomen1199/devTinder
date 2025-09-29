const express = require('express');
const app = express();

app.use('/hello',(req,res) =>{
    res.send("Hello from the server!");
});
app.use('/test',(req,res)=>{
    res.send("Test from the server!");
});
app.use('',(req,res)=>{
    res.send("fmhvbjhrvebvherkhebevh");
});
app.listen(7777,()=>{
    console.log('app is listening on port 7777');
});
