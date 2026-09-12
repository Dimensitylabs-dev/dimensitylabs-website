"use client";

import * as React from "react";
import { CURRENCIES, CurrencyCode } from "./currency-constants";

interface CurrencySelectorProps {
  value: CurrencyCode;
  onChange: (currency: CurrencyCode) => void;
  className?: string;
}

export function CurrencySelector({ value, onChange, className = "" }: CurrencySelectorProps) {
  const currencyList: CurrencyCode[] = ["INR", "USD", "EUR", "GBP", "AED"];

  return (
    <div className={`inline-flex items-center p-1 rounded-full border border-foreground/15 bg-background/80 backdrop-blur-xl shadow-xs ${className}`}>
      {currencyList.map((code) => {
        const item = CURRENCIES[code];
        const isSelected = value === code;

        return (
          <button
            key={code}
            type="button"
            onClick={() => onChange(code)}
            aria-pressed={isSelected}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-300 cursor-pointer ${
              isSelected
                ? "bg-foreground text-background font-semibold shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-foreground/5"
            }`}
          >
            <span className="text-xs">{item.flag}</span>
            <span className="tracking-wider">{code}</span>
          </button>
        );
      })}
    </div>
  );
}
