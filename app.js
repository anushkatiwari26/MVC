const express = require('express');
const app = express();
app.use(express.json());
const {connectDB} = require("./db");    
const empRouter = require("./router/empRouter");

connectDB();
app.use("/",empRouter);

app.listen(4000,()=>{
    console.log("Runnning....");
});    