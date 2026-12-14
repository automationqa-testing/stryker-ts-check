export function discountRate(total: number, isMember: boolean): number {
  if (total >= 5000 && isMember) {
    return 0.2;
  }
  if (total >= 1000 && isMember) {
    return 0.15;
  }
  if (total >= 500 || isMember) {
    return 0.05;
  }
  return 0;
}

export function finalPrice(total: number, isMember: boolean): number {
  if (total < 0) {
    throw new Error("total must not be negative");
  }
  return total - total * discountRate(total, isMember);
}
