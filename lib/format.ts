export function money(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

/** "$15.99" without the trailing ".00" for whole numbers, for prices like "$95". */
export function moneyShort(n: number) {
  return Number.isInteger(n) ? `$${n.toLocaleString("en-US")}` : money(n);
}

export function plural(n: number, one: string, many = `${one}s`) {
  return `${n} ${n === 1 ? one : many}`;
}
