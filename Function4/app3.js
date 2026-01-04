function calcGrade(m){
    if(m>=90){
        return 'A+' ;
    } else if (m>=80){
        return 'A';
    }else if(m>=70){
        return 'B+';
    }else if(m>=60){
        return 'B';
    }else if(m>=50){
        return 'C';
    }else if(m>=40){
        return 'D';
    }else{
        return 'F';
    }   
}
let grade=calcGrade(95);
console.log(grade);