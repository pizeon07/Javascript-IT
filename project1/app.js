function CheckLogin(){
    let username=document.getElementById("Name").value;
    let password=document.getElementById("Password").value;
    let message=document.getElementById("message");


    if(username==="user" && password==="12345"){
        message.innerHTML="Login successful";
    }
    else{
        message.innerText="Login failed";
    }
}