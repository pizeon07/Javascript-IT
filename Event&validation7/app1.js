let input=document.getElementById("Input");
let output=document.getElementById("Output");

input.addEventListener("keyup",function(){
    output.innerText=input.value;
})