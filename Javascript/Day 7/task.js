function sayHi() {
  console.log("Hi there!");
}
sayHi();

function gradeScore(score) {
  if (score >= 90) {
    return "Excellent";
  } else if (score >= 75) {
    return "Good";
  } else {
    return "Needs Improvement";
  }
}
console.log(gradeScore(95));
console.log(gradeScore(82));
console.log(gradeScore(60));

function introduce(name = "Anonymous") {
  console.log(`My name is ${name}`);
}
introduce("Alex");
introduce();

function displayHobbies(...hobbies) {
  console.log("Hobbies:", hobbies.join(", "));
}
displayHobbies("Reading", "Gaming", "Coding");

function showStudentDetails({ name, roll }) {
  console.log(`Student Name: ${name}, Roll Number: ${roll}`);
}
showStudentDetails({ name: "Sarah", roll: 101, class: "CS-A" });

function calculateTotal([price1, price2, price3]) {
  return price1 + price2 + price3;
}
console.log(calculateTotal([10, 25, 15]));

function createAccount({ username, password = "1234" }) {
  console.log(`Username: ${username}, Password: ${password}`);
}
createAccount({ username: "john_doe" });
createAccount({ username: "jane_doe", password: "securePass99" });

sayHello();

function sayHello() {
  console.log("Hello! Function hoisting works.");
}

function createSecretVault(secretMessage) {
  return function revealSecret() {
    console.log(`Secret Message: ${secretMessage}`);
  };
}
const getSecret = createSecretVault("This is top secret!");
getSecret();

function createCounter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}
const counter = createCounter();
console.log(counter());
console.log(counter());
console.log(counter());

function parentFunction() {
  const outerVariable = "I belong to the parent scope!";

  function innerFunction() {
    console.log(outerVariable);
  }

  innerFunction();
}
parentFunction();

function sum(a, b) {
  return a + b;
}
console.log(sum(4, 7));

function addTax(price, taxRate) {
  return price + (price * taxRate);
}
console.log(addTax(100, 0.18));

function curriedAdd(a) {
  return function(b) {
    return a + b;
  };
}
console.log(curriedAdd(5)(10));

function setRole(role) {
  return function(name) {
    console.log(`Welcome, ${name}! You are logged in as ${role}.`);
  };
}
const welcomeAdmin = setRole("Admin");
welcomeAdmin("Alice");
setRole("Student")("Bob");

function greetingFactory(greeting) {
  return function(name) {
    console.log(`${greeting}, ${name}!`);
  };
}
const sayGoodMorning = greetingFactory("Good Morning");
sayGoodMorning("Rachel");

function applyDiscount(discountPercent) {
  return function(price) {
    const finalPrice = price - (price * (discountPercent / 100));
    console.log(`Original: $${price} | After ${discountPercent}% Discount: $${finalPrice}`);
    return finalPrice;
  };
}
const twentyPercentOff = applyDiscount(20);
twentyPercentOff(100);
twentyPercentOff(250);