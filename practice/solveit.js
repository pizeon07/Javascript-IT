//create an array of numbers, access it all using loop
//find the greatest among the array.

// let arr = [2, 1, 4, 3, 6, 55, 1];
// let highest = arr[0];
// for (let i = 1; i < arr.length; i++) {
//   if (arr[i] > highest) {
//     highest = arr[i];
//   }
// }
//  console.log(highest);

// let arr=[1,2,3,4,5];
// for(let i=0;i<arr.length;i++){
//     console.log(arr[i]);
// }

//write a loop that goes through the numbers and only prints the ones that are greater than 15
//print the elements of an array in revers order using for loop.

// let arr=[1,2,3,4,15,20,25];
// for(let i=0;i<arr.length;i++){
//     if(arr[i]>15){
//        console.log(arr[i]);
//     }
// }

// let arr=[1,2,3,4,15,20,25];

// for(let i=arr.length-1;i>=0;i--){
//     console.log(arr[i]);

// }

//create an object with name age and footballoverall
//find the oldest aged persons name
//list everything on the object
//list people whose age is greater than 18

let obj = [
  { name: "Rij", age: 10 },
  { name: "Tri", age: 15 },
  { name: "Pujan", age: 20 },
  { name: "Adarsh", age: 25 },
];
// for(let i=0;i<obj.length;i++){
// console.log(obj[i].name);
// }

// let oldest=obj[0].age;
// for(let i=0;i<obj.length;i++){
//     if(obj[i].age>oldest){
//         oldest=obj[i].age;
//     }
// }
// console.log(oldest);
let oldest = 18;
for (let i = 0; i < obj.length; i++) {
  if (obj[i].age > oldest) {
    console.log(obj[i].age);
  }
}
