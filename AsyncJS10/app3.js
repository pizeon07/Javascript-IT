function downloadData(dog) {
  console.log(dog);
  setTimeout(
    (susFun = () => {
      console.log("Data downloaded");
      dog();
    }),
    2000
  );
}

function DownloadGame() {
  console.log("Downloading Game");
}

downloadData(DownloadGame);
console.log("aw");
