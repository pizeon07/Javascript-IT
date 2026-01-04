function loginUser(callback){
    setTimeout(()=>{
        console.log("User logged in");
        callback();
    },2000);
}
function LoadDashboard(){
    console.log("Dashboard Loaded");
}

loginUser(LoadDashboard);