let name = prompt("Please enter your name:");
if(name){
    console.log(name.length);
    console.log(name.trim().length);

}else{
    console.log('You didnt enter name.');
}