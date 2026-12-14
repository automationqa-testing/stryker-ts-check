export function shippingFee(weightKg: number, express: boolean): number {
  if (weightKg <= 0) {
    return 0;
  }
  let fee = weightKg > 10 ? 200 : 100;
  if (express) {
    fee = fee * 2;
  }
  return fee;
}

export function isFreeShipping(total: number, blocked: boolean): boolean {
  return total > 2000 && !blocked;
}
