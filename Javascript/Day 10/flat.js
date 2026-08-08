
// //flat() - it will flatten nested 



a=[
    [10,50],
    [20,60],
    [1,5],
    [15,25],
    [3,8],
    [100,500]
]

// //  //  //  //  //

// // // // //  //
console.log(a.flat());
console.log(a.flat().filter(num=>num>10));

// you can pass a large depth value to completely flatten deeply nested arrays
const deeplyNestedArray = [1, [2, [3, [4, [5]]]]];


console.log(deeplyNestedArray.flat(Infinity));

