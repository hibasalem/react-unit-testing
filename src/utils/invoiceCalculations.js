// Returns the total including tax, formatted with two decimals (e.g. "110.00").
export function calculateTotal(amount, taxRate) {
  return (amount * (1 + taxRate)).toFixed(2);
}
