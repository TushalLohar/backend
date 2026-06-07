// const fs=require("fs");
// function main (fileName){
    
//     fs.readFile(fileName,"utf-8",function(err , data){
//         let total=0;
//         for(let i=0;i<data.length;i++){
//             if(data[i]===" "){
//                 total++;
//             }
//         }
//         console.log(total+1);
//     })
// }

// main(process.argv[2]) ...2nd argument as the the input


const fs = require('fs');
const { Command } = require('commander');
const program = new Command();



program.command('count_words')
  .description('Count the number of words  in a file')
  .argument('<file>', 'file to count')
  .action((file) => {
    fs.readFile(file, 'utf8', (err, data) => {
      if (err) {
        console.log(err);
      } else {
        const lines = data.split(" ").length;  //tushal lohar gets converted to array as ["tushal","lohar"]...and .length return teh size
        console.log(`There are ${lines} words in ${file}`);
      }
    });
  });

  program.command('count_lines')
  .description('Count the number of lines in a file')
  .argument('<file>', 'file to count')
  .action((file) => {
    fs.readFile(file, 'utf8', (err, data) => {
      if (err) {
        console.log(err);
      } else {
        const lines = data.split("\n").length;
        console.log(`There are ${lines} lines in ${file}`);
      }
    });
  });



program.parse();


