// 1. Use logical operators to find whether the age of a person lies between 10 and 20 ?
//     2 .Demonstrate the  use of switch case statements in js
// 3 .Find whether a number is divisible by 2 and 3
//         4 .Find whether a number is divisible by either 2 or 3
//         5 .Print "You can Drive" or "You can't Drive" based on age being greater than 18 using ternary operator



// var n=15;

// console.log(n);
// if(n>10 && n<20)
// {
//     console.log(`Age ${n} is between 10 and 20`);
// }

let m = 1;

switch (m > 10) {
    case true:
        console.log(`${m} is greater than 10`);
        break;

    case false:
        console.log(`${m} is not greater than 10`);
        break;
}

// let n = 12;

// if (n % 2 === 0 && n % 3 === 0) {
//     console.log(`${n} is divisible by both 2 and 3`);
// } else {
//     console.log(`${n} is not divisible by both 2 and 3`);
// }

// let n = 9;

// if (n % 2 === 0 || n % 3 === 0) {
//     console.log(`${n} is divisible by either 2 or 3`);
// } else {
//     console.log(`${n} is not divisible by either 2 or 3`);
// }

let age = 20;

let result = (age >= 18) ? "You can Drive" : "You can't Drive";

console.log(result);


// let a = 10;
// let b = 25;
// let c = 18;

// if (a >= b && a >= c) {
//     console.log(`${a} is the largest`);
// } else if (b >= a && b >= c) {
//     console.log(`${b} is the largest`);
// } else {
//     console.log(`${c} is the largest`);
// }

// let y = 5;

// while (y < 5) {
//     console.log(i);
//     y++;
// }

// let i = 5;

// do {
//     console.log(i);
//     i++;
// } while (i < 5);



// let i = 1;

// do {
//     console.log(`5 x ${i} = ${5 * i}`);
//     i++;
// } while (i <= 10);

// let Stud = {
//     Amal: 78,
//     Kiran: 98,
//     Rahul: 87
// };

// for (let name in Stud) {
//     console.log(`${name} : ${Stud[name]}`);
// }