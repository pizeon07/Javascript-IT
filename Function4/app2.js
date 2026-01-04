function larAmongThree(a,b,c){
    if (a >= b && a >= c) {
        return a;
    } else if (b >= a && b >= c) {
        return b;
    } else {
        return c;
    }
}
let largest=larAmongThree(1,2,3);
console.log(largest);