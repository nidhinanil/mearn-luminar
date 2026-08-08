class Employee{
    //instance initialization
    setEmployee(id,name,designation,salary)//function
     {
       this.empid=id;
       this.empname=id;
       this.empdesignation=designation;
       this.empsalary=salary;
       console.log("employee details created");
    }
    printEmployee(){
        console.log(this.empid,this.empname,this.empdesignation,this.empsalary);

    }
}

// // // to be execute a class then we need to create an object
// //Object /instance
// // //Object creation
// //object_name= new class_name();



emp=new Employee();

emp.setEmployee(1000,'Manoj','Developer',30000);
emp.printEmployee();

// // // // // //object2;

emp1=new Employee();

emp1.setEmployee(1001,'Santhosh','Tester',20000);
emp1.printEmployee();


//Student class creation

//student rollno, sname,mark,grade

