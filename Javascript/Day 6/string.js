//With template literals(``), It is possible to use both single as well as double quotes inside a string

let sentence1="This is a car"
console.log(sentence1);


let sentence2=`The name"is" John`
console.log(sentence2);


//Escape sequence characters


// let text="This is my"new" car"; //error
let text1 = "This is my \"new \" car.";
let text2 = "The character \\ is called backslash.";
let text3 = "The character \` is called backtick.";

console.log(text1);
console.log(text2);
console.log(text3);


let string="I love \n coding"
console.log(string);
let sentence3 = "This is my \t new laptop."
console.log(sentence3);

let sentence4 = "This is my \v new laptop."
console.log(sentence4);


//type Casting

const num=10;
const str="9";


const num1=40;
console.log(typeof num1);
const numTostr=num1.toString()
console.log(typeof numTostr); //string
console.log(numTostr+9);

//string properties and methods


let sname="Manu"

console.log(sname.length);
console.log(sname.toUpperCase());
console.log(sname.toLowerCase());


var companyName = "Luminar";
console.log(companyName.length);


console.log(companyName[0]);



console.log(companyName[companyName.length -1]);

console.log(companyName.charAt(4));




//Replace


let name1 = "Ann M";
let newname = name1.replace("M","Luka")
//console.log(name);
console.log(newname);


//concatiocation
let str1 = "Hello";
let str2 = "World";

let combined = str1.concat(" ", str2, "!");
console.log(combined); // Output: "Hello World!"