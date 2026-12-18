const copyShareLink = async (url) => {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    await navigator.clipboard.writeText(url);
    return 'clipboard';
  }

  // Fallback path when Clipboard API is unavailable
  const fallbackInput = document.createElement('input');
  fallbackInput.value = url;
  document.body.appendChild(fallbackInput);
  fallbackInput.select();
  document.execCommand('copy');
  document.body.removeChild(fallbackInput);
  return 'fallback';
};

Promise.resolve('https://example.com').then(async (link) => {
  const mode = await copyShareLink(link);
  console.log('Share link copied via:', mode);
});