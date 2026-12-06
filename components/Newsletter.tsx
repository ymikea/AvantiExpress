"use client";
import { useState } from "react";
import { Send } from "lucide-react";

export default function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <form
      className="w-full max-w-md"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
        e.currentTarget.reset();
      }}
    >
      <label htmlFor="em" className="sr-only">Email address</label>
      <div className="flex gap-2">
        <input id="em" type="email" required placeholder="Your email address" className="min-w-0 flex-1 rounded-full bg-white px-5 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-sun" />
        <button className="inline-flex items-center gap-2 rounded-full bg-sun px-6 font-bold text-white transition hover:brightness-110" type="submit">
          Subscribe <Send className="size-4" />
        </button>
      </div>
      {done && <p role="status" className="mt-2 text-sm text-teal-100">Thanks for subscribing! We&apos;ll be in touch.</p>}
    </form>
  );
}
