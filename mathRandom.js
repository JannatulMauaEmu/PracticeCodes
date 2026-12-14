function randomIntBetween(min, max) {
  // Math.random() returns [0, 1); adding 1 lets max be reached before flooring
  return Math.floor(Math.random() * (max - min + 1) + min);
}

console.log(randomIntBetween(1, 10));