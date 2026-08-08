//create an object for car whose properties are {name, model, manufacturer,price}


//1 Display manufacturer information for the car
//2 Check whether the model is present or not
//3 Add property varient
//4 Add property colour


//create an object for car whose properties are {name, model, manufacturer,price}
var car = {
    name: "Honda City",
    model: "sedan",
    manufacturer: "Honda",
    price: "1400000"
}
//1 Display manufacturer information for the car

console.log(car.manufacturer);

//2 Check whether the model is present or not
if ('model' in car) {
    console.log(car['model']);
}
//3 Add property varient

car['varient']='manual';
console.log(car);

//4 Add property colour
car['color'] = ['red','blue','yellow'];
console.log(car);