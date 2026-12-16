export function debounce<Args extends unknown[]>(callback: (...args: Args) => unknown, delay: number) {
  let timer: ReturnType<typeof setTimeout> | undefined;

  function cancel() {
    clearTimeout(timer);
    timer = undefined;
  }

  function debounced(...args: Args) {
    cancel();
    timer = setTimeout(() => {
      timer = undefined;
      callback(...args);
    }, delay);
  }

  debounced.cancel = cancel;
  return debounced;
}
