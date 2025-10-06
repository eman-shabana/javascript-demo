// #region
let myArray = [10, "Karim", true];
let myNumbers = new Array(5, 10, 15);
console.log(myArray[0]);
console.log(myArray[0]);
console.log(myArray[2]);

myArray[2] = false;
console.log(myArray[2]);

let animals = ["dog", "cat"];
console.log(animals.length);
let newArrayLength = animals.push("horse", "fish");
newArrayLength;
animals;
newArrayLength = animals.unshift("bird");
animals;
newArrayLength;

let removedAnimal = animals.shift();
removedAnimal;
animals;
removedAnimal = animals.pop();
removedAnimal;
animals;

// f you want to remove an element in the middle of an array, you need to use the splice() method.
animals = ["Dog", "Cat", "Horse", "Fish"];
animals.splice(1, 2);
animals;
animals.splice(1, 0, "Bird", "Squid");
animals;

// How to Check if a Variable is an Array
console.log(Array.isArray(animals));
console.log(Array.isArray(15));

// How to Iterate or Loop Over an Array

for (const index in animals) {
  console.log(`index ${index} => ${animals[index]}`);
}

for (const animal of animals) {
  console.log(animal);
}

animals.forEach((animal, index, animals) => {
  console.log(`${index}: ${animal}`);
});

// How to Convert an Array into a String

console.log(animals.toString(), typeof animals.toString());

console.log(animals.join(" | "));

// How to Compare Two Arrays

let arrayOne = [7, 8, 9];
let arrayTwo = [7, 8, 9];

console.log(arrayOne === arrayTwo);

// This is because arrayOne and arrayTwo are different objects stored in different memory locations.

// 1) Compare arrays by converting them to JSON object
console.log(JSON.stringify(arrayOne) === JSON.stringify(arrayTwo));

// 2) How to compare arrays with the every() method
let result =
  arrayOne.length === arrayTwo.length &&
  arrayOne.every((element, index) => element === arrayTwo[index]);

result;

arrayOne = [8, 7, 9];
// f you don't care about the order and only want both arrays to have
//  the same elements, you need to use the includes() method instead of the equality === operator.
// 3) How to compare arrays with the includes() method

result =
  arrayOne.length === arrayTwo.length &&
  arrayOne.every((element, index) => arrayTwo.includes(element));

result;

result =
  arrayOne.length === arrayTwo.length &&
  arrayOne.every((element, index) => arrayTwo.indexOf(element) !== -1);

result;

// How to Copy an Array

let copiedArray = arrayTwo.slice();
arrayOne;
copiedArray;

// But keep in mind that the slice() method returns a shallow copy,
// which means that the values of the second array are references to the original array.

let users = [
  { name: "John", email: "john@example.com" },
  { name: "james", email: "james@example.com" },
];

let copiedUsers = users.slice();
// let copiedUsers = [...users];

users;
copiedUsers;

copiedUsers[0].name = "Karim";
// because of the second array is a shallow copy of the original array
copiedUsers;
users;

// to prevent this behavior you need to perform a deep copy
// so that arrayTwo values are disconnected from the original array.

// How to create a deep copy of an array
// The JSON.stringify() transforms the array into a JSON string,
//  and JSON.parse() converts that string back into an array.

users = [
  { name: "John", email: "john@example.com" },
  { name: "james", email: "james@example.com" },
];
copiedUsers = JSON.parse(JSON.stringify(users));

users;
copiedUsers;
copiedUsers[0].name = "Amr";
// Nice Work 😍
copiedUsers;
users;

//  How to Merge Two Arrays into One
let cats = ["tiger", "cat"];
let birds = ["owl", "eagle"];
let dogs = ["wolf", "dog"];

animals = [].concat(cats, birds, dogs);
animals;
cats;
birds;

// How to merge arrays with the spread operator
animals = [...dogs, ...cats];
animals;

// How to Search an Array
// 1. How to find whether an element exists in an array:

let letters = ["a", "b", "c", "d"];
// The includes() method returns true when the element is found, or false when it isn't.
console.log(letters.includes("k"));
console.log(letters.includes("a"));

// 2. How to find the index position of an element in an array

console.log(letters.indexOf("k"));

if (letters.indexOf("a") !== -1) {
  console.log("Element found at index " + letters.indexOf("a"));
}

// 3. How to find elements that meet certain criteria in an array
let stockPrices = [3, 7, 2, 15, 4, 9, 21, 14];

// If your callback function returns true, the currentElement will be added to the result array:
let filteredPrices = stockPrices.filter((price) => price > 5);
filteredPrices;

// How to filter an array of objects

let stocks = [
  {
    code: "GOOGL",
    price: 1700,
  },
  {
    code: "AAPL",
    price: 130,
  },
  {
    code: "MSFT",
    price: 219,
  },
  {
    code: "TSLA",
    price: 880,
  },
  {
    code: "FB",
    price: 267,
  },
  {
    code: "AMZN",
    price: 3182,
  },
];

const filteredStocks = stocks.filter((stock) => stock.price < 1000);

filteredStocks;

// #endregion

