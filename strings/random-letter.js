let name = "Mathematics";
//console.log(name.length);
let letters = name.split("");
//console.log(letters);
let positions = Math.floor(Math.random()*name.length);
//console.log(positions);
 console.log(letters[positions]);
console.log(name.charAt(positions));


