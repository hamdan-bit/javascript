const caloriesBurned = [500, 550, 600, 730, 510, 1000, 490];
const totalcalfn = () => {
    let totalcal = 0;
    for(let i = 0; i < caloriesBurned.length; i++){
        totalcal+=caloriesBurned[i];
    }
    return totalcal;
}
//console.log(totalcalfn(caloriesBurned));
const averageCalfn = ()=> {
    let totalcal = totalcalfn(caloriesBurned);
    return totalcal/(caloriesBurned.length);
}

//console.log(averageCalfn().toFixed(2));

const dailyGoal = () => {
    let dailyGoal;
    for(let i =0; i < caloriesBurned.length; i++){
        caloriesBurned[i] <= 500 ?
        dailyGoal = false
        :dailyGoal = true;
    }
    
return dailyGoal;
}
//console.log(dailyGoal(caloriesBurned));

const createcalObject = () => {
    const calObject = {}
    calObject.totalCalories = totalcalfn(caloriesBurned);
    calObject.averageCalories = averageCalfn().toFixed(2);
    calObject.earnedBonus = dailyGoal(caloriesBurned);

    return calObject;
};
console.log(createcalObject(caloriesBurned));


