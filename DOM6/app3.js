function showInput(){
    let input=document.getElementById("inn").value;
    let output=document.getElementById("output");
    if(input===""){
        output.innerText="Please enter your name";
    }else{
        output.innerText="Hello "+ input;
    }
}