const express= require("express");

const app = express();


function middleware(req , res , next){
    console.log("method is:", req.method);
    console.log("url is:", req.hostname);
    console.log(new Date());
    next();
}

app.use(middleware);// this will apply the middleware to all the routes below it
app.get("/sum/:a/:b",function(request, response){ //:a and :b are path parameters now we can access them via request.params.a and request.params.b
                                                  //now no need like sum?a=1&b=2 we can directly do sum/1/2 and have to use request.params.a and request.params.b to access the values
    const a = parseInt(request.params.a);
    const b = parseInt(request.params.b);

    response.json({
        result: a+b
    })
})
//in express if u have to send json response then use res.json() and if u have to send normal text then use res.send() and if u have to send html then also use res.send() but with html tags in it
app.post("/multiply",express.json,function(req , res){
    console.log(req.body); // this will give us the body of the request in json format but to use this we have to use express.json() middleware to parse the json body of the request
    const a =req.body.a;
    const b =req.body.b;

    res.json({
        result: a*b
    })

})

app.get("/divide", function(req ,res){
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);

    res.json({
        result: a/b
    })

})

app.get("/subtract", function(req , res){
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);

    res.json({
        result: a-b
    })


})


app.listen(3000);