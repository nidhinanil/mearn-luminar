// Print count of each item in the given array
a = [10, 10, 20, 20, 30, 30, 40, 40, 50, 50, 50, 60]
//output { 10:2,20:2,30:2,40:2,50:3,60:1}


// assign an empty object
const numCount = {};


a.map(Number => Number in numCount ? numCount[Number] += 1 : numCount[Number] = 1);

console.log(numCount);
