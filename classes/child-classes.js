/*class Users {
    constructor(username, password) {
    this.name = username;
    this.password = password       
    }
    getname(){
        return this.name
    }

    setname(usersnames){
        this.name = usersnames;
    }

   
}

class usersKasese extends Users {
  constructor(username, password){
    super(username, password)

    this.location = "kasese"
        
    }
     getDetails(){
        console.log(`Name: ${this.name} & Password: ${this.password} Location: ${this.location}` );
    }
}

const userOne = new  usersKasese("hamdan", "fghjk")
userOne.getDetails()*/

//Factory functions to create objcets
//keeping the itmes private not publically available
/*function accountFactory(name, password){
    const accountname = name;
    const accpassword = password
    const loction = "kasese"

    return{
        getDetails: () =>{
            console.log(`Name: ${name}, Password: ${password} Location: ${loction}`);
        }
    }
}

const userOne = accountFactory("hamdan", 4567);
userOne.getDetails();*/

//keeping class properties private
class Bankacc {
    #account
    #balance
    constructor(username) {
        this.#account = "4567fghj";
        this.#balance = 456789
        this.name = username
    }
    getname(){
        return this.name
    }
    setname(users){
        this.name = users;
    }

    getDetails(){
        console.log(`${this.#account}, ${this.#balance}, ${this.name}`);

    }
}
const userOne = new Bankacc("hamdan");
userOne.getDetails();

console.log(userOne.name)
//the console below doesnt work beacuse we are trying to access a private
//field publicly

console.log(userOne)
