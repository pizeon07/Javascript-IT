function largeArr(){
    let num=[2,4,6,8,10];
    let lar=num[0];
    for(let i=0;i<num.length;i++){
        if(num[i]>lar){
            lar=num[i];
        }
    }
    console.log(lar);
}
largeArr();