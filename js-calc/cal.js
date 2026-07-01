//declaring variables
const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const addBtn = document.getElementById('add');
const subBtn = document.getElementById('sub');
const mulBtn = document.getElementById('mul');
const divBtn = document.getElementById('div');
const result = document.getElementById('results');
const clear = document.getElementById('clear');



// function to get the numbers
function getNumbers(){
 return[parseFloat(num1.value), parseFloat(num2.value)];    

}
//function to add two numbers
addBtn.onclick = function add(){
    const [number1, number2] = getNumbers();
    const sum = number1 + number2;
    result.innerText = sum;
}

//function to subtract
subBtn.onclick = function sub(){
    const [number1, number2] = getNumbers();
    const difference = number1 - number2;
   
    result.innerText = difference;
}

// function to multiply
mulBtn.onclick = function mul(){
    const [number1, number2] = getNumbers();
    const product = number1 * number2;
    result.innerText = product;
}

//function to divide
divBtn.onclick = function div(){
    const [number1, number2] = getNumbers();
    if(number2 <= 0){
        result.innerText = 'Error';
    }else{
        const dividend = number1/number2;
        result.innerText = dividend;
    }    
}

clear.onclick = function clearFields(){
    num1.value = "";
    num2.value = "";
    result.innerText = "";
}