/* 

Primitive values are stored directly in the location that the variable accesses. When you assign a primitive value to a variable, it holds that value directly. Examples of primitive values include numbers, strings, booleans, null, undefined, bigint and symbols.

Reference values, on the other hand, are stored in a different location in memory. When you assign a reference value (like an object or an array) to a variable, the variable holds a reference (or pointer) to that location in memory where the actual data is stored. This means that if you change the data in one variable, it can affect other variables that reference the same data.

*/

/* let a = 'A'; // Primitive value
let b = a; // Copying the value of 'a' into 'b'

console.log(a, b);

a = 'Outra coisa'; // Changing the value of 'a'
console.log(a, b); // 'b' remains unchanged because it holds a copy of the original value of 'a' */

/* let a = [1, 2, 3]; // Reference value (array)
let b = a; // Copying the reference of 'a' into 'b'
let c = [...a]; // Creating a shallow copy of 'a' into 'c'

console.log(a, b);

a.push(4); // Modifying the array that 'a' references
console.log(a, b); // 'b' reflects the change because it references the same array as 'a'

b.pop(); // Modifying the array that 'b' references
console.log(a, b); // 'a' reflects the change because it references the same array as 'b'

console.log(a, c); // 'c' remains unchanged because it holds a copy of the original array
console.log(b, c); // 'c' remains unchanged because it holds a copy of the original array

c.push(5); // Modifying the array that 'c' references
console.log(a, c); // 'a' remains unchanged because it references the original array
console.log(b, c); // 'b' remains unchanged because it references the original array */

const a = { name: 'Alice', age: 25 }; // Reference value (object)
const b = a; // Copying the reference of 'a' into 'b'
const c = { ...a }; // Creating a shallow copy of 'a' into 'c'

c.name = 'Bob'; // Modifying the 'name' property of the object that 'c' references

console.log(a, b);
console.log(a, c);