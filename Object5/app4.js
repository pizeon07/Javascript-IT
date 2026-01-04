let marks=[
    {name:"Pujan",mark:99},
    {name:"Tri",mark:98},
    {name:"Bibek",mark:97},
];
let highmark=marks[0].mark;
for(let i=0;i<marks.length;i++){
    if(marks[i].mark>highmark){
         highmark=marks[i].mark;
    }
}
console.log(highmark);
