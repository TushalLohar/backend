// const fs = require("fs");

//     fs.readFile("a.txt","utf-8", function(err,data){
//         console.log(err);
//     })

const express = require("express");
const app = express();

app.get("/", function (req, res) {
  res.send("hello world");
});
app.get("/json", function (req, res) {
  res.json({ message: "hello world" });
});

app.get("/asd", function (req, res) {
  res.send("asd route");
});

app.post("/asd", function (req, res) {
  res.send("asd route from post endpoint");
});


app.listen(3000);
