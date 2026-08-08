var arr=[10, 24,5,43,50,17,2];
//check whether the element is present or not

var elemnet=14;

flag=0;


for(let i of arr)
{
    if(i==elemnet){
        //10==2 F, 24==>2 F,.... 2==2
        flag=1;
        break;
    }
}
console.log(flag==1?"Number is found":"Number is not found")



// to hold an expense  and 


// find total expense 

// find maximum expense

// find minimum expense


var expenses = [12000, 20000, 34000, 10000, 28000, 15000, 50000];
var total = 0;

for (let i of expenses) {
    total += i;
}
console.log(total);



// find maximum expense
let temp = expenses[0];
for (let i = 1; i < expenses.length; i++) {
    if (temp < expenses[i]) {
        temp = expenses[i];
    }
}
console.log(temp);


//find minimum expense
let temp1 = expenses[0];
for (let i = expenses.length; i >= 0; i--) {
    if (temp1 > expenses[i]) {
        temp1 = expenses[i];
    }
}
console.log(temp1);

var maxExp=0;

for(let i of expenses)
{
    if(maxExp<i)
    {
        maxExp=i;
    }
}

console.log("max:"+maxExp)

var mixExp1 = 0;

for (let i of expenses) {
    if (mixExp1 > i) {
        mixExp1 = i;
    }
}
console.log("max:" + minExp1)







var arr = [4,5,6]
var total = 15

for (let i = 0; i < expenses.length; i++) {
   arr[i]=total - arr[i];
}

console.log(arr);


var arr = [4,5,6]
var total = 15
for(let i in arr)
{
    arr{i} = total-arr[i];
}
console.log(arr);


[id,name,designation,location,salary,experience]
employee = [
    [1000, 'Neel', 'Developer', 'Kochi', 25000, 3], //emp
    [1001, 'Max', 'Tester', 'TVM', 20000, 2],
    [1002, 'Vinod', 'QA', 'KNR', 35000, 4],
    [1003, 'Vyom', 'QA', 'Kochi', 45000, 5],
    [1004, 'Laisha', 'Tester', 'TVM', 55000, 7],
    [1005, 'Aahan', 'Developer', 'TVM', 15000, 1],
    [1006, 'Aahil', 'QA', 'Kochi', 25000, 3],
    [1007, 'Shayan', 'Developer', 'KNR', 30000, 3],
    [1000, 'Nihaan', 'Developer', 'Kochi', 25000, 3],

]

1 Print all employee name 
2 Print total number of employee
3 Print developer employee details
4 Print all employee details whose salary > 30000
5 Print details of employee Laisha
6 Sort employee based on descending order of salary
7 sort employee based on ascending order of experience