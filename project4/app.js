function add(a,b){
    return a+b;
}
function subtract(a,b){
    return a-b;
}
function multiply(a,b){
    return a*b;
}
function divide(a,b){
    if(b===0){
        return "Cannot divide by zero"
    }else{
    return a/b;
    }
}
console.log('Sum:',add(1,2));
console.log('Difference:',subtract(1,2));
console.log('Product:',multiply(1,2));
console.log('Quotient:',divide(1,0));