
function linearsearch(arr, find) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === find) {
            return i;
        }
    }
    return -1;
}

console.log(linearsearch([4, 5, 6, 7, 8, 9], 8));



var rainbow = ["red", "orange", "yellow", "green", "blue", "indigo", "violet"];

function linearsearch(arr, find) {
    for (let i in arr) {
        if (arr[i] === find) {
            return i; // return the index if found
        }
    }
    return null; // return null if not found
}

console.log(linearsearch(rainbow, "green"));   // Output: 3
console.log(linearsearch(rainbow, "white"));   // Output: -1









