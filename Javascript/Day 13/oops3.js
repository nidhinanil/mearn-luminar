
class Bank {
    db = {
        1000: { "acno": 1000, "username": "Neer", "password": 1000, "balance": 5000, transaction: [] },
        1001: { "acno": 1001, "username": "Laisha", "password": 1001, "balance": 5000, transaction: [] },
        1002: { "acno": 1002, "username": "Vyom", "password": 1002, "balance": 3000, transaction: [] },
    }


    validateAcoount(acno) {
        return acno in this.db;
    }

    authUser(acno, pswd) {
        if (validateAcoount(acno)) {
            actualpwd = this.db[acno].password;
            if (actualpwd === pswd) {
                return "access granted";
            }
            else {
                return "Invalid Password";
            }
        }
        else {
            return "Invalid Account Number";
        }
    }

    getBalance(acno) {

        console.log(`Your account balance is ${this.db[acno].balance}`);

    }

    fundTranser(fromacno, toacno, amount) {
        if (this.validateAcoount.fromacno)
    }

}