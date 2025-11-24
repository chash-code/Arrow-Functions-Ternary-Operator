// a) Arrow function that returns true if even, else false
const isEven = n => n % 2 === 0;

// b) Rewrite using a ternary operator
let marks = 40; // You can change this to test
let result = marks >= 35 ? "Pass" : "Fail";

// c) Arrow function greet(name) that prints "Hello, " and uses ternary for default "Guest"
const greet = name => console.log(`Hello, ${name ? name : "Guest"}`);

// Example usage
console.log(isEven(4));
console.log(isEven(7)); 
console.log(result); // 
greet("Sam"); //
greet();      //