class Bank {
    createAcc(acno, name, balance, phnno) {
        this.acno = acno;
        this.name =name;
        this.balance =balance;
        this.phnno =phnno;

        console.log("Account Created");
    }

    deposit(amount){
        this.balance = this.balance + amount;
        console.log(`${amount} is Deposied into the account successfully`)

    }

    withdraw(amount){
        if (amount > this.balance)
            console.log("Transaction failed");

        else {
            this.balance = this.balance - amount;
            console.log("Debited from account successfully");
        }
    }

    balanceEnquiry() {
        console.log(`Your account balance is ${this.balance}`);
    }


}

b1 = new Bank();
b1.createAcc(1250, 'sam', 5450, 45612378);
b1.balanceEnquiry();
b1.deposit(2000);
b1.balanceEnquiry();   
b1.withdraw(3000);
b1.balanceEnquiry();   
b1.withdraw(50050);

 




