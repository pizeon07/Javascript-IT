let count=1;

const timer=setInterval(()=>{ //run code in fixed interval
    console.log(count);
    count++;

    if(count>10){
        clearInterval(timer);
    }
},1000);