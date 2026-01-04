async function getUser() {
  const LoadData = new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true;

      if (success) resolve("User data fetched");
      else reject("Err in fetching");
    }, 2000);
  });
  try {
    const data = await LoadData;
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}
getUser();
