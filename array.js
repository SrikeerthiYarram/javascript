// Example 1: Basic Array Operations (push, pop, shift, unshift)
function BasicOperations() {
  let fruits = ["apple", "banana"];
  console.log("Initial array:", fruits);

  // push - adds to end
  fruits.push("orange");
  console.log("After push('orange'):", fruits);


  // pop - removes from end
  let removed = fruits.pop();
  console.log("After pop():", fruits, "| Removed:", removed);

  // unshift - adds to beginning
  fruits.unshift("mango");
  console.log("After unshift('mango'):", fruits);

  // shift - removes from beginning
  removed = fruits.shift();
  console.log("After shift():", fruits, "| Removed:", removed);
}

// Example 2: Array Iteration (forEach, map)
function Iteration() {
  console.log("\n=== Example 2: Array Iteration ===");

  let numbers = [1, 2, 3, 4, 5];

  // forEach - execute function for each element
  console.log("Using forEach to print doubled values:");
  numbers.forEach((num) => console.log(`  ${num} * 2 = ${num * 2}`));

  // map - creates new array with transformed values
  let squared = numbers.map((num) => num * num);
  console.log("Original:", numbers);
  console.log("Squared using map:", squared);
}
// Example 3: Array Filtering and Finding
function FilterAndFind() {
  console.log("\n=== Example 3: Filter and Find ===");

  let ages = [12, 18, 25, 30, 15, 45, 17];

  // filter - creates new array with elements that pass test
  let adults = ages.filter((age) => age >= 18);
  console.log("All ages:", ages);
  console.log("Adults (>= 18):", adults);

  // find - returns first element that passes test
  let firstAdult = ages.find((age) => age >= 18);
  console.log("First adult age:", firstAdult);

  // includes - checks if array contains value
  console.log("Includes 25?", ages.includes(25));
  console.log("Includes 100?", ages.includes(100));
}
