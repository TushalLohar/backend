// import chalk from 'chalk';



// console.log(chalk.blue("hello world"));
// console.log(chalk.red.bold("hello world"));
// console.log(chalk.green.underline("hello world"));
 

console.log(__dirname)
const path = require("path");
    console.log(__dirname+"../../index.js"+"/projects"+"/index.js"); //just gets the path but it is not correct as there are extra slashes and it is not joining properly
    console.log(path.join(__dirname,"../../index.js","/projects","/index.js"));  //gives the correct path by joining the path and removing the extra slashes

