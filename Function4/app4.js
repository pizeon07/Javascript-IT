function factorial(n){
    let fact=1;
    for(let i=2;i<=n;i++){
        fact=fact*i;
    }
    return fact;
}
let factor=factorial(5);
console.log(factor);