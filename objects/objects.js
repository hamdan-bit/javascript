// const student = {
//     firstname: "hamdan",
//     secondname: "bwambale",
//     age: 23,
//     role: "IT support",
//     organization: "Hope for rwenzori foundation",
//     ISstillEmployed: true,
//     educationStatus: {
//         primary: "himaPSchool",
//         secondary: "kichwamba",
//         tertiary: "kabele university"
//     },
//     action: function(){
//         return `Time for ${this.organization}`
//     }
// }
// console.log(student.educationStatus);
// console.log(student.action());

/*
const truck = {
    wheels: 4,
    engine: function(){ return "vroooom!";},
    seats: 4
};

const bently = Object.create(truck);
console.log(bently);
bently.wheels = 4;
bently.horsepower = 8;
bently.doors = 2
bently.seats = 2;
bently.engine = function(){
    return "RrrTtttt";
}

//console.log(bently.engine);

const audi = Object.create(bently);
console.log(audi.horsepower);
console.log(audi.doors);
console.log(audi.engine);
audi.engine = function() { return 'shhaaaq'};
console.log(audi.engine);
*/

//for in loop used in objects

const musicband = {
    vocals: "Mowzey Radio",
    femalernb: "cindy sanyu",
    freestyle: "Feffe busii",
    Ttwister: "DaAgent",
    dancehall: "Bafana",
    overallRNB: "JBaraka"
};

/*musicband.bestvideoproction = "Andree";
console.log(Object.keys(musicband));
console.log(Object.values(musicband));

for (let job in musicband){
    console.log(`${musicband[job]} is best at ${job}`)
}
delete musicband.dancehall;
console.log(musicband.hasOwnProperty("dancehal"));
console.log(musicband);*/

//destructuring objects
console.log(Object.values(musicband));

// const {vocals, femalernb, freestyle, dancehall, overallRNB} = musicband;
// console.log(vocals);
// console.log(overallRNB);


function singer({vocals}){
    return `${vocals} sings!`;
}

console.log(singer(musicband));