var arr = [10, 14, 1, 2, 3, 15];

console.log(arr.sort());


console.log(arr.sort((n1, n2) => n1 - n2));

console.log(arr.sort((n1, n2) => n2 - n1));


// var vehicle = ["bus","car","bike","cycle"];

// console.log(vehicle.sort());
// console.log(vehicle.reverse());

// var points = [40, 100, 1, 5, 25, 10];

// // Given an array of numbers and perform sorting
// // 1.ascending order the numbers 
// // 2.descending order the numbers
// // 3.find the lowest number
// // 4.find the highest number