// Three ways to create strings
const doubleQuoted = "Hello";
const singleQuoted = 'Hello';
const templateLiteral = `Hello, ${doubleQuoted}!`;

// Common string property and methods mentioned
doubleQuoted.length;             // number of characters
doubleQuoted.toUpperCase();        // "HELLO"
doubleQuoted.toLowerCase();        // "hello"
"  padded text  ".trim();        // removes excess whitespace
doubleQuoted.startsWith("He");     // boolean check for starting substring