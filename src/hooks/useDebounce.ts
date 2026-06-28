export default function useDebounce(func: Function, wait: number) {
  let timeOutId: number;
  return function (...args: any) {
    clearTimeout(timeOutId);
    timeOutId = setTimeout(() => {
      func.apply(this, args);
    }, wait);
  };
}
