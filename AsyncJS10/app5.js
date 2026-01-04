const datafetch=new Promise((resolve,reject)=>{
    setTimeout(() => {
      const success = true;

      if (success) resolve("Data fetched");
      else reject("Err in fetching");
    }, 2000);
})

datafetch
    .then((msg)=>{
        console.log(msg);
    })
    .catch((err)=>{
        console.log(err);
    })