// JavaScript String Methods

// 1. toUpperCase() → converts string to CAPITAL letters
let name = "aqsa";
console.log("toUpperCase():", name.toUpperCase());
// Output: AQSA

// 2. toLowerCase() → converts string to small letters
let city = "FAISALABAD";
console.log("toLowerCase():", city.toLowerCase());
// Output: faisalabad

// 3. trim() → removes extra spaces from start & end
let message = "   Hello World   ";
console.log("trim():", message.trim());
// Output: "Hello World"

// 4. slice() → extracts part of string (start, end)
let text1 = "JavaScript";
console.log("slice(0,4):", text1.slice(0, 4));
// Output: Java

// 5. substring() → extracts part (no negative index)
let text2 = "Programming";
console.log("substring(0,6):", text2.substring(0, 6));
// Output: Progra

// 6. replace() → replaces text with new value
let sentence = "I love cats";
console.log("replace():", sentence.replace("cats", "dogs"));
// Output: I love dogs

// 7. includes() → checks if text exists (true/false)
let checkText = "Hello World";
console.log("includes('World'):", checkText.includes("World"));
// Output: true

// 8. indexOf() → returns position of first match
let word = "JavaScript";
console.log("indexOf('S'):", word.indexOf("S"));
// Output: 4

// 9. split() → converts string into array
let data = "apple,banana,mango";
console.log("split(','):", data.split(","));
// Output: ["apple", "banana", "mango"]

// 10. concat() → joins two or more strings
let firstName = "Aqsa";
let lastName = "Khalid";
console.log("concat():", firstName.concat(" ", lastName));
// Output: Aqsa Khalid
