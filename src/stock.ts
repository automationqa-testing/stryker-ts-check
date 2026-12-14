export function stockLabel(count: number): string {
  if (count <= 0) {
    return "out";
  }
  if (count < 5) {
    return "low";
  }
  return "available";
}
