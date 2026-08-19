"use client";

import { useEffect, useRef, useState } from "react";
import { CurrencyOption } from "../types";
import Image from "next/image";

type TokenSelectProps = {
  tokens: CurrencyOption[];
  value: string;
  onChange: (value: string) => void;
  disabledToken?: string;
};

export default function TokenSelect({
  tokens,
  value,
  onChange,
  disabledToken,
}: TokenSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredTokens = tokens.filter((token) =>
    token.symbol.toLowerCase().includes(search.toLowerCase()),
  );

  const getTokenIcon = (symbol: string) => {
    return `/tokens/${symbol.toLowerCase()}.svg`;
  };

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative">
      {/* Selected value */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800 p-3 text-left text-white"
      >
        {value && (
          <Image
            src={getTokenIcon(value)}
            alt={value}
            width={20}
            height={20}
            className="h-5 w-5 rounded-full"
          />
        )}

        {value || "Select Token"}
        <span>▼</span>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute z-10 mt-2 w-44 rounded-xl border border-zinc-700 bg-zinc-800 shadow-lg">
          {/* Search */}
          <input
            type="text"
            placeholder="Search token..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border-b border-zinc-700 bg-zinc-800 p-3 text-white outline-none"
          />

          {/* Options */}
          <div
            className="max-h-64 overflow-y-auto token-scrollbar"
            ref={dropdownRef}
          >
            {filteredTokens.map((token) => (
              <button
                key={token.symbol}
                type="button"
                disabled={token.symbol === disabledToken}
                onClick={() => {
                  onChange(token.symbol);
                  setIsOpen(false);
                  setSearch("");
                }}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-white hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Image
                  src={getTokenIcon(token.symbol)}
                  alt={token.symbol}
                  width={20}
                  height={20}
                  className="h-5 w-5 rounded-full"
                />

                <span>{token.symbol}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
