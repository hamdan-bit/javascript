class users {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    getName(){
        return this.age;
    }

    setName(username){
        this.age = username;
    }

    getDetails(){
       console.log(`Name: ${this.name} Age: ${this.age}`);

    }
}
const useOne = new users("hamdan", 24);
useOne.getDetails();

const sendJSON = JSON.stringify(useOne);
console.log(sendJSON)
console.log(typeof sendJSON);

const receiveJSON = JSON.parse(sendJSON);
console.log(receiveJSON);
console.log(typeof receiveJSON)