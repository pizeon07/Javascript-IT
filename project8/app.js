const product=(a,b,c)=> a*b*c; //not change
console.log("Product:",product(1,2,3));

let ar=[1,2,3,4,5]; //may change
let arr=[...ar,6,7,8,9];
console.log("MergedArray:",arr);

function sum(...numbers){
    return numbers.reduce((a,b)=>a+b,0);
}
console.log("Sum: ",sum(1,2,3,4,5,6));
