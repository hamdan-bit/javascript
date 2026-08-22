const userOne = {
    name: "hamdan rugarama",
    pin: 4566,
    balance: 2000
};

const transActions = [
    {
        type: "withdraw",
        amount: 500
    },
     {
        type: "deposit",
        amount: 1100
    },
    {
        type: "deposit",
        amount: 20000
    },
    {
        type: "withdraw",
        amount: 50000
    }
];

const trans = (actions, user) =>{
    let currentBalance = user.balance;
    for(let i = 0; i<actions.length; i++){
        
        switch (actions[i].type) {
            case 'deposit':
                currentBalance = currentBalance + actions[i].amount;
                console.log(`Transaction ${[i+1]}: Type: ${actions[i].type} ${actions[i].amount}. Balance: ${currentBalance}`);
                break;
        
            case 'withdraw':
                if(currentBalance < actions[i].amount){
                    console.log(`Transaction ${[i+1]}: You can't withdraw ${actions[i].amount} coz your account is ${currentBalance}`);
                }else{
                    currentBalance = currentBalance - actions[i].amount;
                    console.log(`Transaction ${[i+1]}: Type: ${actions[i].type} ${actions[i].amount}. Balance: ${currentBalance}`);
                }
                break;
        }
    }
    return currentBalance;
}

console.log(`Final Balance: ${trans(transActions, userOne)}`);
