// //Types of function parameters

// //Required parameters
// function add(a, b) {
//     return a + b;
// }

// console.log(add(5, 7)); // Output: 12




// //Default Parameters


// function discount(amount=100)
// {

//     console.log(`The total amount ${amount} `);
// }

// discount()
// discount(450)


// Rest Parameters(...)
// find maximum value

// function max(...numbers){
//     console.log(Math.max(...numbers))
// }

// max(3,5,6,9,10)



// // Parameter Destructuring 

// // 1. Object Destructuring


// const student = {
//     id: 123,
//     name: "Mill",
//     batch: "MERN"
// }


// function studentDetails({id,name,batch})
// {
//   console.log(id,name,batch);

// }        

// studentDetails(student);

// //2. Array Destructuring


// function days([sun,mon,tue,wed,thu,fri,sat]){
//     console.log(sun, mon, tue, wed, thu, fri, sat);
// }

// var weeks=["Sunday","Monday","Tuesday","Wednesday","Thurday","Friday","Saturday"]
// days(weeks)



// //function hoisting
// sayHello()

// function sayHello(){
//     console.log("hello world")
// }

// // closure


// Remember variables values after execution is over of a function

function outer() {
    let count = 0;

    function inner(){
        count++;
        console.log(count);
    }

    return inner;
}

//outer()

const counter = outer();

counter();
counter();
counter();


