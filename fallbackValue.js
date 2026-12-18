const isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';
const isNode = typeof process !== 'undefined' && process.versions != null && process.versions.node != null;

function readPreference(key, fallbackValue = null) {
  if (isBrowser && window.localStorage) {
    try {
      const value = window.localStorage.getItem(key);
      return value !== null ? value : fallbackValue;
    } catch (error) {
      console.warn('localStorage access blocked:', error);
      return fallbackValue;
    }
  }
  if (isNode && process.env[key.toUpperCase()]) {
    return process.env[key.toUpperCase()];
  }

  return fallbackValue;
}

console.log('Environment:', { isBrowser, isNode });
console.log('Theme preference:', readPreference('theme', 'light'));