const cartItems = [
    {
    name: "Rice",
    price: 3.00,
    category: "vegetable",
    },
    {
    name: "Milk",
    price: 2.50,
    category: "diary"
    }
];

const maxBudget = 10.20;

const totalPricefn = (cart) => {
   let totalPrice = 0;
    for(let i = 0; i<cart.length; i++){
        let finalPrice = cart[i].price;
        if(cart[i].category === 'vegetable'){
            finalPrice = 0.9*cart[i].price;
        }
        totalPrice+=finalPrice;
    }
    return totalPrice;
}

const finalprice = totalPricefn(cartItems);
const generateRecpt = (cart, bugdet, total) =>{
    let totalPrice = totalPricefn(cart)
    for(let i = 0; i<cart.length; i++){
   console.log(cart[i].name);
   console.log(cart[i].price);
   console.log(cart[i].category); 
    }
    console.log(total);
return budgetfn(bugdet, total);
}

const budgetfn = (budget, total) =>{

    let budgetstatement = "";
    if(total > budget){
        budgetstatement ="we are over budget";
    }else if(total < budget){
        budgetstatement = 'we are under budget'
    }else{budgetstatement ="OPtimal budget";}  

 return budgetstatement;
}
console.log(`${generateRecpt(cartItems, maxBudget, finalprice)}`);