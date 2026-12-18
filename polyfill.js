if (typeof window.Promise === 'undefined') {
  console.warn('Native Promise is missing; ensure a Promise polyfill is loaded first.');
}

function fetchData(shouldSucceed = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldSucceed) {
        resolve({ status: 'ok', items: [1, 2, 3] });
      } else {
        reject(new Error('Request failed'));
      }
    }, 300);
  });
}

fetchData(true)
  .then((result) => console.log('Loaded:', result))
  .catch((error) => console.error('Error:', error));

// Modern source code (e.g., src/app.js)
const fetchGreeting = async (name) => {
  await Promise.resolve();
  return `Hello, ${name}!`;
};

fetchGreeting('World').then((message) => console.log(message));



// Example webpack.config.js using babel-loader
const path = require('path');

module.exports = {
  entry: './src/app.js',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
  },
  module: {
    rules: [
      {
        test: /\.m?js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env'],
          },
        },
      },
    ],
  },
};

// babel.config.js (or inside babel-loader options in webpack.config.js)
module.exports = {
  presets: [
    [
      '@babel/preset-env',
      {
        useBuiltIns: 'usage',
        corejs: 3,
        targets: '> 0.25%, not dead',
      },
    ],
  ],
};




// Example application code using modern built-in features/methods
const items = [1, 2, 3, 4];
const firstMatch = items.find((item) => item > 2);

const userMap = new Map();
userMap.set('id', 101);

Promise.resolve(firstMatch).then((value) => {
  console.log('Match:', value, 'Map size:', userMap.size);
});