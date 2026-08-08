//print all elements, whose values are less than 10 in given array
a = [
    [1, 2],
    [10, 22],
    [14, 21],
    [3, 6],
    [5, 9],
    [19, 28],
]

for(let i of a)
    for (let j of i)
{
    if (j < 10) { console.log(j); }
}

// var arr=[2,3,4,5]
// for (let i of arr) {
//    for (let j of arr) {
//         if ( i+j==9)

//             console.log(`pairs are ($i)`);
//     }
