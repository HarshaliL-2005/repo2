let express = require('express');
let app = express();


// console.log("Hello World")
app.get("/", (req, res)=> {
    console.log("Hello World")
    res.send("Hello World");
})

 module.exports = app;
