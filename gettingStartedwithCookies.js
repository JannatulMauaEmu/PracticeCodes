document.cookie = 'uid=u1';

document.cookie = 'userName=Max; max-age=3600; path=/';

console.log(document.cookie);

const cookies = Object.fromEntries(
  document.cookie
    .split('; ')
    .filter(Boolean)
    .map((entry) => {
      const [key, ...rest] = entry.split('=');
      return [key, decodeURIComponent(rest.join('='))];
    })
);
console.log(cookies.uid);

document.cookie = 'uid=; max-age=0; path=/';