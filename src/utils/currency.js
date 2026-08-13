const USD_TO_INR = 83;

export const formatPrice = (usdPrice) => {
  const inrPrice = usdPrice * USD_TO_INR;

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(inrPrice);
};