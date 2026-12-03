"use client";

import { useId, useState } from "react";
import { Button } from "./button";

/**
 * Layout of the "Join the Crew" sign-up. Saving addresses, de-duplicating them and the
 * Turnstile check come with features.json B10; until then the form says so honestly.
 */
export function NewsletterForm() {
  const id = useId();
  const [status, setStatus] = useState<string | null>(null);

  return (
    <form
      className="flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:items-end"
      onSubmit={(e) => {
        e.preventDefault();
        setStatus("Sign-up isn't connected yet in this preview. Nothing was saved.");
      }}
    >
      <div className="flex flex-1 flex-col gap-2">
        <label htmlFor={`${id}-email`} className="text-sm font-semibold">
          Your email
        </label>
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          required
          autoComplete="email"
          className="min-h-12 rounded-[2px] border-2 border-chalk/40 bg-pit px-4 text-chalk placeholder:text-chalk/50 focus:border-signal"
          placeholder="you@example.com"
        />
      </div>
      <Button type="submit">Join the crew</Button>
      <p role="status" className="text-sm text-signal sm:basis-full">
        {status}
      </p>
    </form>
  );
}
