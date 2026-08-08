//reduce() - function apply to all array element and return a single value (it will last value)



a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// // // /// /// /// ///find sum of elements
// // // /// /// /// ///find highest elements
// // // /// /// /// ///find lowest elements

console.log(a.reduce((n1, n2) => n1 + n2));//sum
console.log(a.reduce((n1, n2) => n1 > n2 ? n1 : n2));//highest
console.log(a.reduce((n1, n2) => n1 < n2 ? n1 : n2));//lowest



//reduceRight()  - function apply to  all array elements and returns a single value


arr = [
    [1, 'chinnu', 100],
    [2, 'minnu', 200],
    [3, 'ponnu', 100],
    [4, 'manu', 100],
    [5, 'anu', 300],
]

console.log(arr.reduce((n1, n2) => n1[2] < n2[2] ? n1 : n2));//last value
console.log(arr.reduceRight((n1, n2) => n1[2] < n2[2] ? n1 : n2));//first value
