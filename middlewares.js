const express = require("express");

const app = express();

//function returns a boolean if teh age is greater than 40 or not

function isOldEnough(age) {
  if (age >= 14) {
    return true;
  } else {
    return false;
  }
}

// same thing via middlewares
function isOldEnoughMiddleware(req , res , next){
    const age = req.query.age;
    if(age>=14){
        next();
    }
    else{
        res.json({
            msg:"sorry u are not eligibles for the ridesss",
        })
    }
}


app.get("/ride", function (req, res) {  //normal fucntion
  if (isOldEnough(req.query.age)) {
    res.json({
      msg: "you have succesfully riden the ride 1",
    });
  } else {
    res.json({
      msg: "sorry u are not eligible for this ride",
    });
  }
});

//now below we have introduce middlewares 
// now to have that every route uses same middlesware i.e. this old wnough wala then just do app.use(isOldEnoughMiddleware) and then all the routes will have that middleware but here we are just using it for one route
app.use(isOldEnoughMiddleware); // this will apply the middleware to all the routes below it


// app.get("/ride2",isOldEnoughMiddleware, function (req, res) { //using middlewaeres dont have toc heck agin his age
//     res.json({
//       msg: "you have succesfully riden the ride 2",
   
// });
// });
app.get("/ride2", function (req, res) { 
    res.json({
      msg: "you have succesfully riden the ride 2",
   
});
});

app.listen(3000);
