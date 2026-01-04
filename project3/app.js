function markManager(){
    let marks=[30,45,50,55,60];
    let total=0;
    let highest=marks[0];
    let average=0;

    for(let i=0;i<marks.length;i++){
        total+=marks[i];

        if(marks[i]>highest){
            highest=marks[i];
        }
    }

    average=total/marks.length;

    console.log("TOTAL:",total);
    console.log("HIGHEST:",highest);
    console.log("AVERAGE:",average)
}
markManager();