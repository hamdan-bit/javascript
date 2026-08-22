// function sum(num1, num2){
//     return num1 + num2;
// }
// console.log(`${sum(45, 56)}`)

//same function but using arrow functions
// const addtn = (num1, num2) => {
//     return num1 + num2;
// }
// console.log(`${addtn(50, 78)}`);

//getting username from email
// const getUsername = (email) => {
//     return email.slice(0, email.indexOf("@"));
// }

// console.log(getUsername("hamdaan@gmail.com"));


//sentencecase
const toSentenceCase = (name1) => {
    return name1.charAt(0).toUpperCase() + name1.slice(1).toLowerCase();
}
console.log(toSentenceCase("opIYO"));