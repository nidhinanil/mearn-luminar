
//Student class creation

//student rollno, sname,mark,grade


class student{
    //instance initialization
    setStudent(sname, rollno, mark, grade)//function
    {
        this.stdname = sname;
        this.stdno = rollno;
        this.stdmark = mark;
        this.stdgrade = grade;
        console.log("Student details created");
    }

    printstudent() {
        console.log(this.stdname, this.stdno, this.stdmark, this.stdgrade );

    }
    }

std = new student();
std.setStudent('Sarath', 10,'A', 300);
std.printstudent();