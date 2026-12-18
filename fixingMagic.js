const timerTime = 2000;

const intervalId = setInterval(() => {
  console.log('Sending analytics data...');
}, timerTime);

document.getElementById('stop-analytics-btn').addEventListener('click', () => {
  clearInterval(intervalId);
});

//prefix webpack command
"scripts": 
{
  "build": "cross-env NODE_OPTIONS=--openssl-legacy-provider webpack",
  "build:dev": "cross-env NODE_OPTIONS=--openssl-legacy-provider webpack-dev-server"
}

const path = require('path');

module.exports = {
  mode: 'development',
  entry: './src/app.js',
  output: {
    filename: 'app.js',
    path: path.resolve(__dirname, 'assets', 'scripts'),
    publicPath: 'assets/scripts/'
  },
  devtool: 'cheap-module-eval-source-map',
  devServer: {
    contentBase: './'
  }
};