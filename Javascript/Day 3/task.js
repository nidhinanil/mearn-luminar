// ===============================
// JavaScript Tasks - Answers
// ===============================

// 1. Declare variables and check data types
let firstName = "Nidhin";
let lastName = "Anil";
let country = "India";
let city = "Pathanamthitta";
let age = 22;
let isMarried = false;
let year = 2026;

console.log(typeof firstName);
console.log(typeof lastName);
console.log(typeof country);
console.log(typeof city);
console.log(typeof age);
console.log(typeof isMarried);
console.log(typeof year);

// 2. Convert Miles to Kilometers and Kilometers to Miles
let miles = 10;
let kilometers = miles * 1.60934;
console.log(`${miles} miles = ${kilometers} km`);

let km = 16.0934;
let milesResult = km / 1.60934;
console.log(`${km} km = ${milesResult} miles`);

// 3. Convert Hours into Minutes and Seconds
let hours = 2;
let minutes = hours * 60;
let seconds = hours * 3600;

console.log(`${hours} hours = ${minutes} minutes`);
console.log(`${hours} hours = ${seconds} seconds`);

// 4. Check if type of '10' is equal to 10
console.log(typeof '10' === typeof 10); // false

// 5. Check Voting Eligibility using Ternary Operator
let personAge = 20;
let vote = personAge >= 18 ? "Eligible to Vote" : "Not Eligible to Vote";
console.log(vote);

// 6. Check if parseInt('9.8') is equal to 10
console.log(parseInt("9.8") === 10); // false

// 7. Convert USD to INR and INR to USD
let usd = 100;
let exchangeRate = 86;

let inr = usd * exchangeRate;
console.log(`${usd} USD = ₹${inr}`);

let indianRupees = 8600;
let usdValue = indianRupees / exchangeRate;
console.log(`₹${indianRupees} = ${usdValue} USD`);

// 8. Calculate Area and Circumference of a Circle
let radius = 7;
let area = Math.PI * radius * radius;
let circumference = 2 * Math.PI * radius;

console.log("Area =", area);
console.log("Circumference =", circumference);

// 9. Convert Celsius to Fahrenheit and Fahrenheit to Celsius
let celsius = 30;
let fahrenheit = (celsius * 9 / 5) + 32;
console.log(`${celsius}°C = ${fahrenheit}°F`);

let f = 86;
let c = (f - 32) * 5 / 9;
console.log(`${f}°F = ${c}°C`);

// 10. Three Truthy Values
console.log(Boolean(1));
console.log(Boolean("Hello"));
console.log(Boolean([]));

// 11. Three Falsy Values
console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(null));