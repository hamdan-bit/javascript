"use strict"
const makeErrorfn = () =>{
    let i = 1;
    while(i<=5){
        try{
            if(i%2!==0){
                throw new Error("odd number");
            }
            console.log("Even number")
        }catch(err){
            console.error(err.stack)
        }finally{
            i++;
            console.log('...finally executed')
        }
    }
}
makeErrorfn()