const regexFromConstructor = new RegExp('\\S+@\\S+\\.\\S+');
const emailRegex = /^\S+@\S+\.\S+$/;

// Testing strings with .test()
emailRegex.test('test.com');      // false (missing '@')
emailRegex.test('test@test.com');



// Creating regular expressions with literal or constructor syntax
const regex1 = /hello/;
const regexFromConstructor = new RegExp('hello');

// Case-sensitive substring matching with .test()
regex1.test('hello');          // true
regex1.test('hi there, hello'); // true
regex1.test('Hello');           // false (case-sensitive)

// Alternation with parentheses and pipe '|' for case flexibility
const regex2 = /(h|H)ello/;
regex2.test('hello'); // true
regex2.test('Hello'); // true
regex2.test('ello');  // false (must start with 'h' or 'H')

// Wildcard '.' matches any single character (except newline)
const wildcardRegex = /.ello/;
wildcardRegex.test('hello'); // true
wildcardRegex.test('jello'); // true
wildcardRegex.test('ello');  // false (requires a leading character)

// Escaping special characters with '\' (e.g., '\.' for literal dot, '\S' vs 'S')
const emailRegex = /^\S+@\S+\.\S+$/;