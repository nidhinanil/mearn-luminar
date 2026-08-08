db = {
    1000: { "acno": 1000, "username": "Neer", "password": 1000, "balance": 5000, transaction: [] },
    1001: { "acno": 1001, "username": "Laisha", "password": 1001, "balance": 5000, transaction: [] },
    1002: { "acno": 1002, "username": "Vyom", "password": 1002, "balance": 3000, transaction: [] },
}

//1 create a function for validate account number. To validate account check
//if account number in db return true otherwise return false

function validateAcoount(acno) {
    return acno in db ? true : false;
}

    //console.log(validateAcoount(1002));

    //2 create a function for authenticate user using account number and password 
    //if both are in db then print 'access granted' otherwise print 'permission denied'
    //authenticated(acno,pswd)?access granted else permission denied

    function authUser(acno, pass) {
        if (validateAcoount(acno)) {
            actualpwd = db[acno].password;
            if (actualpwd === pass) {
                return "access granted";  
            }
            else
            {
                return "Invalid Password";    
            }
        }
        else {
            return "Invalid Account Number";
        }
    }

    console.log(authUser(1002, 1002));  
console.log(authUser(1005, 1002));  
console.log(authUser(1002, 1005));  