document.cookie = 'uid=u1; max-age=86400; path=/';

const expiresDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString();
document.cookie = `sessionId=xyz789; expires=${expiresDate}; path=/; SameSite=Lax`;

function getCookies() {
  return document.cookie
    .split('; ')
    .filter(Boolean)
    .reduce((acc, pair) => {
      const [rawKey, ...rawVal] = pair.split('=');
      acc[decodeURIComponent(rawKey)] = decodeURIComponent(rawVal.join('='));
      return acc;
    }, {});
}

const allCookies = getCookies();
console.log(allCookies.uid);

document.cookie = 'uid=u2; max-age=86400; path=/';

document.cookie = 'uid=; max-age=0; path=/';