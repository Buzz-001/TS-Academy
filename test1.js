/*¬
let name = "Buzz Lightyear";
console.log(name);
let fruits = [{ name: "Apple", taste: "sweet" }, { name: "Banana", taste: "sweet" }, { name: "Cherry", taste: "tart" }];
for (let i = 0; i < fruits.length; i++){
    console.log(fruits[i].name + " is " + fruits[i].taste);
}


let cars = ["Toyota", "Dodge", "Ford", "Nissan"];
const speed = cars.forEach((car) => {
  console.log(`${car} is fast`);
});
*/

let stats = [
    { name: "Toyota", maxSpeed: 95 },
    {name: 'Dodge' , maxSpeed : 98 },
    {name: 'Nissan' , maxSpeed : 101 },
    {name: 'Ford' , maxSpeed : 85  }
];

const fastestCars = stats.filter((bySpeed)=>{
   if (bySpeed.maxSpeed > 95) {
    console.log(`${bySpeed.name} is fast!`)
   }
})

let num = [1,2,3,4,5,6,7,8,9,10];
const sum = num.reduce((acc, cur) => acc + cur ,0);
console.log(sum)