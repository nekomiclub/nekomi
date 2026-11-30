'use client';

/**
 * @fileoverview Client-Side utilities and lib
 */

/** Force focus on input */
export function forceInputFocus(query: string) {
  setTimeout(() => {
    const search = document.querySelector(query) as HTMLInputElement | undefined;
    if (!search) return;

    let i = 0;

    setInterval(() => {
      if (i !== 5) {
        i += 1;
        search.focus();
      }
    }, 50);
  }, 1);
}



/** Copy the given text to the clipboard */
export function copyToClipboard(textToCopy: string) {
  if (typeof window === 'undefined') return;

  // Navigator clipboard api needs a secure context (https)
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(textToCopy);
  } else {
    // Use the 'out of viewport hidden text area' trick
    const textArea = document.createElement('textarea');
    textArea.value = textToCopy;

    // Move textarea out of the viewport so it's not visible
    textArea.style.position = 'absolute';
    textArea.style.left = '-999999px';

    document.body.prepend(textArea);
    textArea.select();

    try {
      document.execCommand('copy');
    } catch (error) {
      console.error(error);
    } finally {
      textArea.remove();
    }
  }
}
