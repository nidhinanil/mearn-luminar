//[id,name,designation,location,salary,experience]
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


//print details of employee laisha

console.log(employee.find(emp => emp[1] =='Laisha'));
console.log(employee.filter(emp=>emp[2]=='Developer'))

