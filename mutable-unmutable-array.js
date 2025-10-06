//#region

// Array Mutations in JavaScript
// https://www.sitepoint.com/immutable-array-methods-javascript/

const numbers = [10, 20, 30, 40, 50];
const countdown = numbers.reverse();
countdown;
// The unfortunate side effect of the operation is that the reverse() method has mutated the numbers array as well.
// This is not what we wanted at all:
numbers;
// Even worse, the two variables both reference the same array,
//  so any changes that we subsequently make to one will affect the other
countdown.push(60);
countdown;
numbers;

// map is an immutable array method
const evens = numbers.map((number) => number * 2);
evens;
// Now, if we check the numbers array, we can see that it hasn’t been affected by calling the method:
numbers;

/*

 -  It can be hard to remember which do which.

 - Ruby has a nice solution to this in the way it uses bang notation !.
 -  Any method that causes a permanent change to the object calling it ends in a bang!.
 - [1,2,3].reverse! will reverse the array, while [1,2,3].reverse will return a new array with the elements reversed.

*/

// Immutable Array Methods: Let’s Fix this Mutating Mess!
//  Let’s look at how we can avoid using them.

// It’s not so hard to write some functions that return a new array object instead of mutating the original array.
// These functions are our immutable array methods.
// these functions will always accept the array itself as the first parameter.

// pop function that returns a copy of the original array but without the last item
/**
 *
 * @param {*} array
 * @returns returns a copy of the original array but without the last item
 */
const pop = (array) => array.slice(0, -1);

const food = ["🍏", "🍌", "🥕", "🍩"];
console.log(pop(food));
food;

//  push function that will return a new array, but with a new element(s) appended to the end
const push = (array, ...elements) => [...array, ...elements];
console.log(push(food, "🍆", "test1", "test2"));
food;

// Shift and Unshift

const shift = (array) => array.slice(1);
console.log(shift(food));

const unshift = (array, ...elements) => [...elements, ...array];
console.log(unshift(food, "test1", "test2"));
food;

// reverse It will return a copy of the array in reverse order, instead of mutating the original array:

const reverse = (array) => [...array].reverse();

console.log(reverse(food));

// Removing an Array Item at specific position

const remove = (array, index) => {
  if (array.indexOf(array[index]) === -1) {
    throw new Error("Out of bounds index: " + index);
    return;
  }

  return [...array.slice(0, index), ...array.slice(index + 1)];
};

food;
console.log(remove(food, 2));

const insert = (array, index, value) => {
  if (array.indexOf(array[index]) === -1) {
    throw new Error("Out of bounds index: " + index);
    return;
  }
  return [...array.slice(0, index), value, ...array.slice(index)];
};

food;
console.log(insert(food, 3, "test1"));

// splice
const splice = (array, start, count, ...params) => [
  ...array.slice(0, start),
  ...params,
  ...array.slice(start + count),
];

food;
console.log(splice(food, 1, 2, "🧁", "🍰"));

// the golden rule: make a copy of the original array using the spread operator first.
// Then, immediately apply any mutating methods to this copy

// #endregion
