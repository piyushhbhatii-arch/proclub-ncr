"use client";

import { useState } from "react";
import { Lock } from "lucide-react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      window.location.reload();
    } else {
      setError("Incorrect password. Try again.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-charcoal px-5">
      <form onSubmit={submit} className="w-full max-w-sm rounded-md border border-white/10 bg-[#16130f] p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold">
            <Lock className="h-5 w-5" />
          </span>
          <div>
            <p className="font-serif text-2xl text-[#f7f4ef]">Pro Club NCR</p>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Admin Console</p>
          </div>
        </div>
        <label className="mt-8 block text-sm text-white/70">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus
          className="mt-2 h-12 w-full rounded-sm border border-white/15 bg-black/30 px-4 text-sm text-white outline-none focus:border-gold"
          placeholder="Enter admin password"
        />
        {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="mt-5 h-12 w-full rounded-sm bg-gold text-sm font-semibold text-charcoal transition-colors hover:bg-gold-soft disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
        <p className="mt-4 text-center text-[11px] text-white/30">
          Default password: proclub2026 · set ADMIN_PASSWORD to change
        </p>
      </form>
    </div>
  );
}
