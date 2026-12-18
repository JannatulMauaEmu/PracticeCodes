async function copyTextWithFallback(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      console.log('Copied to clipboard using Clipboard API.');
      return true;
    } catch (err) {
      console.error('Clipboard API failed:', err);
    }
  }
  try {
    const tempTextArea = document.createElement('textarea');
    tempTextArea.value = text;
    tempTextArea.setAttribute('readonly', '');
    tempTextArea.style.position = 'fixed';
    tempTextArea.style.opacity = '0';
    document.body.appendChild(tempTextArea);

    tempTextArea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(tempTextArea);

    if (successful) {
      console.log('Copied using fallback execCommand.');
      return true;
    }
  } catch (fallbackErr) {
    console.error('Fallback copy failed:', fallbackErr);
  }
  console.warn('Unable to copy text in this browser.');
  return false;
}