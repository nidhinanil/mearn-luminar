function Employee() {

    const employee = {
        id: empid.value,
        name: empname.value,
        addr: empadd.value,
        desg: empdes.value,
        exp: empexp.value,
        sal: empsal.value
    };

    console.log(employee);

    if (employee.id in localStorage) {

        alert("Employee already exists");

    } else {

        localStorage.setItem(
            employee.id,
            JSON.stringify(employee)
        );

        alert("Employee details are added");

        empid.value = "";
        empname.value = "";
        empadd.value = "";
        empdes.value = "";
        empexp.value = "";
        empsal.value = "";
    }
}


function Search() {

    let key = srid.value;

    const employee = JSON.parse(
        localStorage.getItem(key)
    );

    console.log(employee);

    if (employee) {

        result.innerHTML = `
            <div class="bg-white p-5 rounded-xl shadow-lg mt-5">
                
                <h3 class="text-2xl font-bold mb-4">
                    Employee Details
                </h3>

                <p><b>Employee ID:</b> ${employee.id}</p>
                <p><b>Name:</b> ${employee.name}</p>
                <p><b>Address:</b> ${employee.addr}</p>
                <p><b>Designation:</b> ${employee.desg}</p>
                <p><b>Experience:</b> ${employee.exp}</p>
                <p><b>Salary:</b> ${employee.sal}</p>

            </div>
        `;

    } else {

        alert("Employee not found");

        result.innerHTML = "";
    }
}