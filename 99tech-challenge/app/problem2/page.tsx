"use client";

import { useEffect, useState } from "react";
import { CurrencyOption, CurrencyPrice } from "./types";
import { getLatestPrices } from "./utils";
import TokenSelect from "./components/TokenSelect";

export default function Problem2Page() {
  const [tokens, setTokens] = useState<CurrencyOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState("");
  const [fromToken, setFromToken] = useState("");
  const [toToken, setToToken] = useState("");
  const [isRotating, setIsRotating] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const from = tokens.find((t) => t.symbol === fromToken);
  const to = tokens.find((t) => t.symbol === toToken);

  const exchangeRate = from && to ? from.price / to.price : 0;

  const receivedAmount =
    from && to && amount
      ? ((Number(amount) * from.price) / to.price).toFixed(6)
      : "";

  const handleSwap = () => {
    const temp = fromToken;
    setIsRotating(true);

    setFromToken(toToken);
    setToToken(temp);

    setTimeout(() => setIsRotating(false), 300);
  };

  const handleConfirm = async () => {
    if (!amount || !fromToken || !toToken) return;

    setSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      setSuccessMessage(
        `Successfully swapped ${amount} ${fromToken} for ${receivedAmount} ${toToken}`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleAmountChange = (value: string) => {
    const cleaned = value.replace(/^0+(?=\d)/, "");
    setAmount(cleaned);
  };

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const response = await fetch(
          "https://interview.switcheo.com/prices.json",
        );

        const data: CurrencyPrice[] = await response.json();

        //await new Promise((resolve) => setTimeout(resolve, 2000));
        setTokens(getLatestPrices(data));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPrices();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-zinc-700 border-t-blue-500" />
      </div>
    );
  }
  return (
    <div className="flex min-h-screen bg-linear-to-b from-slate-950 via-black to-slate-900 items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl">
        <h1 className="mb-6 text-2xl font-bold text-white">Currency Swap</h1>

        {exchangeRate > 0 && (
          <div className="mt-4 text-center text-sm text-zinc-400">
            1 {fromToken} = {exchangeRate.toFixed(6)} {toToken}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm text-zinc-400">You Send</label>

            <div className="flex gap-2">
              <input
                type="number"
                value={amount}
                placeholder="Please enter an amount"
                onChange={(e) => handleAmountChange(e.target.value)}
                className="flex-1 rounded-xl border border-zinc-700 bg-zinc-800 p-3 text-white"
              />

              <TokenSelect
                value={fromToken}
                onChange={setFromToken}
                tokens={tokens}
                disabledToken={toToken}
              />
            </div>
          </div>

          <div className="flex justify-center">
            <button
              className="h-14 w-14 rounded-full bg-zinc-800 text-white mt-4 flex items-center justify-center hover:bg-zinc-700 transition-transform duration-300"
              onClick={handleSwap}
            >
              <span
                className={`transition-transform duration-300 ${
                  isRotating ? "rotate-180" : ""
                }`}
              >
                ⇅
              </span>
            </button>
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-400">
              You Receive
            </label>

            <div className="flex gap-2">
              <input
                type="number"
                value={receivedAmount}
                readOnly
                className="flex-1 rounded-xl border border-zinc-700 bg-zinc-800 p-3 text-white"
              />

              <TokenSelect
                value={toToken}
                onChange={setToToken}
                tokens={tokens}
                disabledToken={fromToken}
              />
            </div>
          </div>

          <button
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white"
            onClick={handleConfirm}
            disabled={!amount || !fromToken || !toToken || submitting}
          >
            {submitting ? "Swapping..." : "Confirm Swap"}
          </button>

          {successMessage && (
            <div className="mt-4 rounded-xl border border-green-500 bg-green-500/10 p-3 text-green-400">
              {successMessage}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
