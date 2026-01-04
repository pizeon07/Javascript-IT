function countEvenOdd(){
    let arr=[5,6,7,8,9];
    let count=0;

    for(let i=0;i<arr.length;i++){
        if(arr[i]%2===0){
            count++;   
        }
    }
    console.log(count);
}
countEvenOdd();