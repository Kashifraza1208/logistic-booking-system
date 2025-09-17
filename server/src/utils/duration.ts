export const estimatedRideDurationHours = (
  fromPincode: string,
  toPincode: string
): number => {
  const from = parseInt(fromPincode, 10);
  const to = parseInt(toPincode, 10);

  if (isNaN(from) || isNaN(to)) return 1;

  return Math.abs(to - from) % 24;
};
