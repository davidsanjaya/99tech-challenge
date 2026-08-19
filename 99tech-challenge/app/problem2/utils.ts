import { CurrencyOption, CurrencyPrice } from "./types";

export const getLatestPrices = (prices: CurrencyPrice[]): CurrencyOption[] => {
  const latestMap = new Map<string, CurrencyPrice>();

  prices.forEach((item) => {
    const existing = latestMap.get(item.currency);

    if (!existing || new Date(item.date) > new Date(existing.date)) {
      latestMap.set(item.currency, item);
    }
  });

  return Array.from(latestMap.values())
    .map((item) => ({
      symbol: item.currency,
      price: item.price,
      date: item.date,
    }))
    .sort((a, b) => a.symbol.localeCompare(b.symbol));
};
