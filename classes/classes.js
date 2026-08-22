class accountNum{
    constructor(username, useraccount, accountBalance){
        this.name = username;
        this.account = useraccount;
        this.balance = accountBalance;
        this.translog = [];
    }
    getaccountname(){
        return this.name;
    }
    setaccountname(accountname){
        this.name = accountname;

    }
    getTrans(){
        return this.translog;
    }
    setTrans(transaction){
        this.translog.push(transaction);
    }

    get accountBal(){
        return this.balance;
    }
    set accountBal(accountBal){
        this.balance = accountBal;
    }
    get accountNo(){
        return this.account;
    }
    set accountNo(accountNo){
        this.account = accountNo;
    }
    getDetails(){
        console.log(`Account Details: ${this.name} : ${this.account} : ${this.balance}`);


    }


}

const userOne = new accountNum("hamdan", "4567gg", 50000);
userOne.name = "Dan";
userOne.setaccountname("Bwambale Hamdan");
userOne.accountBal = 500000;
userOne.accountNo = "56789nf"
userOne.getDetails()
console.log(`${userOne.getaccountname()}`);

userOne.setTrans("Deposit");
userOne.setTrans("withdraw");
userOne.setTrans("payment")
console.log(`${userOne.getTrans()}`)

const userTwo = new accountNum("Rugarama", "45678jd", 500000);
userTwo.balance = 1000000;
userTwo.getDetails();            