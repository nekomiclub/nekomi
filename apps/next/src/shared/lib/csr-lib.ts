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