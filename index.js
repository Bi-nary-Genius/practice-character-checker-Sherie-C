const readline = require("readline-sync");
let destination = readline.question("What is your favorite country to travel to?");
let indice = readline.questionInt("Enter an index number: ");
let character = destination[indice];
console.log("The character at index " + indice + " is " + character + "!");