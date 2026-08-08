let nestedArray = [
    [5, 6, 7, -2],
    [-5, -6, -7],
    [8, 9, 10],
    [3, 5, 2, 1, 4],
    [-3, 5, 2, 1],
    [4, 2, 6, 8]
];

console.log("1.", findMax(nestedArray));
function findMax(arr) {
    let max = arr[0][0];
    arr.flat().forEach(num => {
        if (num > max) max = num;
    });
    return max;
}

console.log("2.", calculateAverage(nestedArray));
function calculateAverage(arr) {
    let flat = arr.flat();
    return flat.reduce((a, b) => a + b, 0) / flat.length;
}

console.log("3.", countNegative(nestedArray));
function countNegative(arr) {
    return arr.flat().filter(num => num < 0).length;
}

console.log("4.", subarraySums(nestedArray));
function subarraySums(arr) {
    return arr.map(sub => sub.reduce((a, b) => a + b, 0));
}

console.log("5.", sortSubarrays(nestedArray));
function sortSubarrays(arr) {
    return arr.map(sub => sub.sort((a, b) => a - b));
}

console.log("6.", flattenArray(nestedArray));
function flattenArray(arr) {
    return arr.flat();
}

console.log("7.", removeDuplicates(nestedArray));
function removeDuplicates(arr) {
    return [...new Set(arr.flat())];
}

console.log("8.", reverseSubarrays(nestedArray));
function reverseSubarrays(arr) {
    return arr.map(sub => sub.reverse());
}

console.log("9.", filterEvenNumbers(nestedArray));
function filterEvenNumbers(arr) {
    return arr.flat().filter(num => num % 2 === 0);
}

console.log("10.", longestSubarray(nestedArray));
function longestSubarray(arr) {
    return arr.reduce((a, b) => a.length > b.length ? a : b);
}

let numbers = [10, 25, 30, 45, 70, 36, 50];

console.log("11.", addEvenNumbers(numbers));
function addEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}

console.log("12.", divisibleBy10(numbers));
function divisibleBy10(arr) {
    return arr.filter(num => num % 10 === 0);
}

console.log("13.", squareNumbers([3, 4, 5, 6, 7]));
function squareNumbers(arr) {
    return arr.map(num => num * num);
}

console.log("14.", removeArrayDuplicates([1, 2, 2, 3, 4, 4]));
function removeArrayDuplicates(arr) {
    return [...new Set(arr)];
}

console.log("15.", reverseInPlace([1, 2, 3, 4, 5]));
function reverseInPlace(arr) {
    return arr.reverse();
}

console.log("16.", intersection([1, 2, 3, 4], [3, 4, 5, 6]));
function intersection(arr1, arr2) {
    return arr1.filter(num => arr2.includes(num));
}

console.log("17.", removeFalsy([0, 1, false, 2, null, 3, undefined]));
function removeFalsy(arr) {
    return arr.filter(Boolean);
}

console.log("18.", shuffleArray([1, 2, 3, 4, 5]));
function shuffleArray(arr) {
    return arr.sort(() => Math.random() - 0.5);
}