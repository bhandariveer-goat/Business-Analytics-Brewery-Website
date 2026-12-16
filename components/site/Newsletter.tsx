"use client";

import { useState } from "react";
import { CheckIcon } from "@/components/ui/icons";

/** Mock newsletter sign-up. Nothing is sent anywhere. */
export function Newsletter({ tone = "light" }: { tone?: "light" | "navy" }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const navy = tone === "navy";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("That email doesn't look complete. Check for a missing @ or dot.");
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <p role="status" className={`flex items-center gap-2 text-[1.05rem] ${navy ? "text-shell" : "text-navy"}`}>
        <CheckIcon className="size-5" />
        You&apos;re on the list. Look for the next release note in your inbox.
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-[480px]">
      <label htmlFor={`nl-${tone}`} className={`mb-2 block text-sm font-semibold ${navy ? "text-shell" : "text-navy"}`}>
        Email address
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id={`nl-${tone}`}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
          }}
          onBlur={() => email && !/^\S+@\S+\.\S+$/.test(email) && setError("That email doesn't look complete. Check for a missing @ or dot.")}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `nl-${tone}-err` : undefined}
          className="field flex-1"
          placeholder="you@example.com"
        />
        <button
          type="submit"
          className={`min-h-12 shrink-0 rounded-[var(--radius-btn)] px-6 font-semibold ${navy ? "bg-shell text-navy hover:bg-dune" : "bg-navy text-shell hover:bg-navy-soft"}`}
        >
          Sign up
        </button>
      </div>
      {error && (
        <p id={`nl-${tone}-err`} className={`mt-2 text-sm font-medium ${navy ? "text-[#f3b9b9]" : "text-error"}`}>
          {error}
        </p>
      )}
      <p className={`mt-2 text-sm ${navy ? "text-[#b9c4d4]" : "text-slate"}`}>About one email a month: new releases, garden events, nothing else.</p>
    </form>
  );
}
