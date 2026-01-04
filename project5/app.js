let student=[
    {name:"Pujan",mark:99},
    {name:"Tri",mark:98},
    {name:"Bibek",mark:100},
    {name:"Avisesh",mark:96},
];
let total=0;
let highest=student[0].mark;
for(let i=0;i<student.length;i++){
    total+=student[i].mark;
    if(student[i].mark>highest){
        highest=student[i].mark;
    }
}
let average=total/student.length;

console.log("Total student:", student.length);
console.log("Total marks:",total);
console.log("Highest mark:",highest);
console.log("Average marks:",average)
