const students = [
    {
        name: "hamdan Owekah",
        marks: [23, 49, 89, 90]
    },
    {
        name: "bwambale rugarama",
        marks: [50, 44, 30, 70]
    },
    {
        name: "dan rugarama",
        marks: [40, 50, 30, 70,]
    },
    {
        name: "dan bwambale",
        marks: [90, 50, 60, 100]
    }
];

const averagefn = (studentMarks) =>{
    let total = 0;
    
    for(let i = 0; i < studentMarks.length; i++){
        total+=studentMarks[i];
    }
    let average = total/(studentMarks.length)

    return average ;
}

const assignGradefn = (averagevalue)=>{
    let grade = "";
    if(averagevalue>=90){
        grade = 'A';
    }else if(averagevalue>=80){
        grade ='B';
    }else if(averagevalue>=70){
        grade ='C';
    }else if(averagevalue>=60){
        grade ='D';
    }else if(averagevalue>=50){
        grade ='E';
    }else {grade = 'F'};
    return grade;
}

for(let i=0; i < students.length; i++){
    console.log(`Name: ${students[i].name}`);
    console.log(`Marks: ${students[i].marks}`);
    console.log(`Average: ${averagefn(students[i].marks)}`);
    console.log(`Grade: ${assignGradefn(averagefn(students[i].marks))}`);
    console.log('---------------------------------------------------------')


}