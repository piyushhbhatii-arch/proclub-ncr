"use client";

import { useMemo, useState } from "react";
import { formatPrice } from "@/lib/utils";

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-foreground">{label}</label>
        <span className="rounded-sm bg-gold-tint px-2.5 py-1 text-sm font-semibold text-gold">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-border accent-gold"
      />
    </div>
  );
}

export default function EmiCalculator() {
  const [amount, setAmount] = useState(20000000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const { emi, total, interest } = useMemo(() => {
    const r = rate / 12 / 100;
    const n = years * 12;
    const emiVal = r === 0 ? amount / n : (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalVal = emiVal * n;
    return { emi: emiVal, total: totalVal, interest: totalVal - amount };
  }, [amount, rate, years]);

  const principalPct = (amount / (amount + interest)) * 100;

  return (
    <div className="grid gap-8 rounded-md border border-border bg-surface p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-7">
        <Slider label="Loan amount" value={amount} min={1000000} max={150000000} step={500000} onChange={setAmount} format={formatPrice} />
        <Slider label="Interest rate (p.a.)" value={rate} min={6} max={14} step={0.05} onChange={setRate} format={(v) => `${v.toFixed(2)}%`} />
        <Slider label="Tenure" value={years} min={1} max={30} step={1} onChange={setYears} format={(v) => `${v} yrs`} />
      </div>

      <div className="flex flex-col justify-center rounded-md bg-charcoal p-6 text-center text-[#f7f4ef]">
        <p className="text-xs uppercase tracking-[0.2em] text-white/60">Monthly EMI</p>
        <p className="mt-2 font-serif text-4xl text-gold-soft">
          ₹{Math.round(emi).toLocaleString("en-IN")}
        </p>
        <div className="mt-6 space-y-3 text-left text-sm">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-white/60">Principal</span>
            <span className="font-semibold">{formatPrice(amount)}</span>
          </div>
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-white/60">Total interest</span>
            <span className="font-semibold">{formatPrice(Math.round(interest))}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white/60">Total payable</span>
            <span className="font-semibold text-gold-soft">{formatPrice(Math.round(total))}</span>
          </div>
        </div>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/15">
          <div className="h-full bg-gold" style={{ width: `${principalPct}%` }} />
        </div>
        <p className="mt-2 text-[11px] text-white/50">Gold = principal share of total payment</p>
      </div>
    </div>
  );
}
