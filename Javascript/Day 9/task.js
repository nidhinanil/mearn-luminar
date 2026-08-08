// TASK-1

// 1. Print all duplicate elements in an array

let arr = [10, 6, 7, 8, 10, 5, 7, 3, 5];

let duplicate = arr.filter((value, index) => arr.indexOf(value) !== index);

console.log("Duplicate elements:", [...new Set(duplicate)]);


// 2. Find common elements in both arrays using linear search and binary search

let arr1 = [5, 7, 8, 3];
let arr2 = [7, 8, 2, 1];

function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return true;
        }
    }
    return false;
}

let commonLinear = arr1.filter(value => linearSearch(arr2, value));

console.log("Common elements using Linear Search:", commonLinear);


function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            return true;
        }
        else if (arr[mid] < target) {
            left = mid + 1;
        }
        else {
            right = mid - 1;
        }
    }

    return false;
}

let sortedArr2 = [...arr2].sort((a, b) => a - b);

let commonBinary = arr1.filter(value => binarySearch(sortedArr2, value));

console.log("Common elements using Binary Search:", commonBinary);



// TASK-2

let employee = [
    [1000, "Neel", "Developer", "Kochi", 25000, 3],
    [1001, "Max", "Tester", "TVM", 20000, 2],
    [1002, "Vinod", "QA", "KNR", 35000, 4],
    [1003, "Vyom", "QA", "Kochi", 45000, 5],
    [1004, "Laisha", "Tester", "TVM", 55000, 7],
    [1005, "Aahan", "Developer", "TVM", 15000, 1],
    [1006, "Aahil", "QA", "Kochi", 25000, 3],
    [1007, "Shayan", "Developer", "KNR", 30000, 3],
    [1008, "Nihaan", "Developer", "Kochi", 25000, 3]
];


// 1. Print all employee names

console.log("Employee Names:");

employee.forEach(emp => {
    console.log(emp[1]);
});


// 2. Print total number of employees

console.log("Total Employees:", employee.length);


// 3. Print developer employee details

console.log("Developer Employees:");

console.log(employee.filter(emp => emp[2] === "Developer"));


// 4. Print employee details whose salary > 30000

console.log("Salary greater than 30000:");

console.log(employee.filter(emp => emp[4] > 30000));


// 5. Print details of employee Laisha

console.log("Laisha Details:");

console.log(employee.find(emp => emp[1] === "Laisha"));


// 6. Sort employee based on descending order of salary

console.log("Salary Descending Order:");

console.log([...employee].sort((a, b) => b[4] - a[4]));


// 7. Sort employee based on ascending order of experience

console.log("Experience Ascending Order:");

console.log([...employee].sort((a, b) => a[5] - b[5]));




// TASK-3


// 1. Purpose of filter()

let numbers = [1, 2, 3, 4, 5];

console.log("Filter example:");

console.log(numbers.filter(num => num > 3));


// 2. How filter() works

console.log("Filter even numbers:");

console.log(numbers.filter(num => num % 2 === 0));


// 3. Create new array of even numbers using filter()

let evenNumbers = numbers.filter(num => num % 2 === 0);

console.log("Even Numbers:", evenNumbers);


// 4. Difference between filter() and find()

console.log("Find example:");

console.log(numbers.find(num => num > 3));


// 5. Purpose of map()

console.log("Map example:");

console.log(numbers.map(num => num * 2));


// 6. Double each element using map()

let doubleArray = numbers.map(num => num * 2);

console.log("Double Array:", doubleArray);


// 7. Difference between map() and forEach()

let result = numbers.map(num => num + 1);

console.log("Map returns new array:", result);

numbers.forEach(num => console.log("forEach value:", num));


// 8. Extract properties from array of objects using map()

const people = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Eve", age: 28 }
];

let names = people.map(person => person.name);

console.log("Names:", names);


// 9. reduce() method example

let sum = numbers.reduce((total, value) => {
    return total + value;
}, 0);

console.log("Sum using reduce:", sum);


// 10. reduceRight() method example

let words = ["Hello", "World", "JavaScript"];

let sentence = words.reduceRight((a, b) => {
    return a + " " + b;
});

console.log("reduceRight result:", sentence);