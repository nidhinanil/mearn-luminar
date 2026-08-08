// Object collection of key/value pairs




//  // // create an employee object having properties as id,name,designation,salary



var employee = {

    id: 1,
    name: "john",
    designation: "Developer",
    salary: 35000,
    experience: 4

}


// Display the employee objects
console.log(employee);


// // // // Fetch particular value from an objects

console.log(employee["name"]);

// // // // print employee Salary

console.log(employee.salary);

//to check whether a particular key is present in the employee objects

// // In operator o/p - boolean value is required

// //  //   //check experience

console.log("experience" in employee);
console.log("gender" in employee);

// Add vaccine
employee.isVaccinated = true;
console.log(employee);

employee.vaccine = 'covidshield';
console.log(employee);


// //Update
employee.vaccine = 'covaxin';
console.log(employee);


// // // Increment Salary by 5k

employee.salary+=5000;
console.log(employee);

// // // // // //Print key/Value pairs one by one

for(let key in employee){
    console.log(`${key}:${employee[key]}`);


}

// // Delete Key from an array

delete employee.experience;
console.log(employee);