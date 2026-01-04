let secretNumber=7;

function CheckGuess(){
    // let guess=Number(document.getElementById("guess").value);
    // let result=document.getElementById("result");

    let input=document.getElementById("guess").value;
    let guess=Number(input);
    let result=document.getElementById("result");

    if(input===""){
        result.innerText="Enter a number";
        return;
    }

    if(guess===secretNumber){
        result.innerText="You won!";
    }else if (guess>secretNumber){
        result.innerText="Too high!";
    }else{
        result.innerText="Too low!";
    }
}
CheckGuess();