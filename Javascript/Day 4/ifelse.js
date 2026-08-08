===================//
If else
==================//


var n1 = 8;

// // // // check if the number is even

if (n1 % 2 == 0) {
    console.log("Number is Even");
} else {
    console.log("number is Odd");
}


var n2 = 0;

if (n2 > 0) {
    console.log("The number is positive")
}
//check if number is 0

else if (n2 == 0) {
    console.log("the number is 0");
}

else {
    console.log("The number is negative")
}


//check if neither the two no are equal , less than or greater than zero


var n3=7;
var n4=6;


if (n3==n4){
    console.log("numbers are equal");
}
else if( (n4<0) && (n5<0)) {
    console.log("numbers are less than )")
    }
else
    {
   console.log(`${n1} is greater than ${n2}`)
}

//Nested

var n1=5;
var n2=5;

if(n1==n2){
    if((n1<0) && (n2<0))
    {
    console.log("numbers are less than 0)");
    }
    else{
        console.log("numbers are greater than 0");
    }
}

else {
    if ((n1 < 0) && (n2 < 0)) {
        console.log("numbers are less than 0)");
    }
    else {
        console.log("numbers are greater than 0");
    }

    console.log(`Numbers are not equal and numbers are ${n1} and ${n2}`);
}


//for loop
//Example 2: Display Numbers from 1 to 5;

var limit=5;
for( i=1; i<=limit ; i++)
{
    console.log(limit);
}   



// for loop
// Example 2: Display Numbers from 1 to 20;

var limit = 20;
for (i = 1; i <= 20; i++) {
    console.log("Hello World");
}   



// Sum of natural number

var sum=0
var limit=100

for (i = 1; i <= limit; i++)
{
    sum+= i;
}

console.log(sum);


The for.. in loop is used to iterate over the student object and print its properties


The object key is assigned to variable key.
// student[key] is used to access the value of key.


const student = {

     sname: "Monica",
     class: 7,
     age: '12'
}

console.log(student); // { name: 'Monica, class : 7', age:12 }
console.log(student ['sname']) ; // Monica
// //  //  //  /// using for.....in

//display the properties

    for (let i in student) {
        // Display the properties
        console.log(i + " : " + student[i]);
    }


array

const students = ['John', 'Sara', 'Jack'];


for (let s of students)
{
    console.log(s);

    //display the values

}

// Use for... of loop to iterate over string values. for examples,

//string 
const string = 'code';

// // //using for... of loop
for (let i of string)
{
    console.log(i);
}

var i = 1;
var n= 5

// //while loop from i = 1 to 5
while(i <= n)
{
   console.log(i);
   i+=1;
}

//print odd no from 1 to 10

var i=1;
var n=10;

while(i<=n)
{
    if(i%2 != 0 )
    {
        console.log(`${i} is odd`)
    }
    i++;
}

//print factorial

n=4;
fact =1;
while(n>0)
{
    fact*=n ;
    n--;
}

console.log(fact);

//Do while

let i =1;
const n=5;

do {

    console.log(i);
    i++;
}
while(i<=n);


for(let i =1; i<=5; i++)
{
    if(i==3)
    {
        break;

    }
    console.log(i);
}

for (let i = 1; i <= 5; i++) {
    if (i == 3) {
        continue;

    }
    console.log(i);
}
