function productDescription(strings, productName, productPrice) {
  console.log(strings);      // array of static string parts around interpolations
  console.log(productName);  // first interpolated expression value
  console.log(productPrice); // second interpolated expression value
  return 'This is a product';
}

const prodName = 'JavaScript Course';
const prodPrice = 29.99;

const productOutput = productDescription`This product (${prodName}) is ${prodPrice}.`;
console.log(productOutput);