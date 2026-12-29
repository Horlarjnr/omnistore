// DummyJSON prices are plain numbers (e.g. 9.99). They are shown as Naira as they are.
// To convert instead (for example from US dollars), set PRICE_RATE to your exchange rate.
const PRICE_RATE = 1;

export const formatNaira = (amount) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
  }).format((amount ?? 0) * PRICE_RATE);
