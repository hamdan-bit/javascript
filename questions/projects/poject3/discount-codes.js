
const couponCodesObj = {
    save20: 0.8,
    freeship: 0,
    save40: 0.6
};

const orderTotal = 10000;
const couponCode = 'save20';

const verifyCodefn = (CouponObj, code) =>{
       if(CouponObj.hasOwnProperty(code)){
        const discountRate = CouponObj[code];
        console.log(`${code} is valid and discount rate is ${discountRate}`);
        return discountRate;
       }else {

        console.log(`${code} is invalid`);
        return 1;
       };
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  
    }


const ordertotalfn = (CouponObj, code, Total) => {
    let discountRate = verifyCodefn(CouponObj, code);
   // const discountedTotal = (Total-(Total*discountRate));

    // let discountedTotal, finalRate;
    // if(discountRate == 0){
    //     finalRate = 1;
    //     discountedTotal = finalRate*Total;
    // return discountedTotal;} else{
    //     discountedTotal = discountRate*Total;
    //     return discountedTotal;
    // }

    discountRate == 0 ? 
    discountRate = 1
    : discountRate*Total;
    

  return discountRate*Total;
}
console.log(`Total is ${orderTotal}`);
console.log(`Final Total is ${ordertotalfn(couponCodesObj, couponCode, orderTotal)}`);