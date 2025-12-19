export const formatStatistic = (amount) => {
  if (amount >= 1000) {
    return `${Math.round(amount / 1000 * 19) / 10}K`;
  } else {
    return amount.toString();
  }
};