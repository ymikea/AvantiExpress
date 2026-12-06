"use client";
import { useState } from "react";

export default function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <form
      className="mt-6"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
        e.currentTarget.reset();
      }}
    >
      <label htmlFor="em" className="mb-2 block font-bold text-white">Subscribe to our mailing list</label>
      <div className="flex gap-2">
        <input id="em" type="email" required placeholder="you@email.com" className="min-w-0 flex-1 rounded-full bg-white px-4 py-2.5 text-ink outline-none focus:ring-2 focus:ring-sun" />
        <button className="rounded-full bg-sun px-5 font-bold text-white transition hover:brightness-110" type="submit">Subscribe</button>
      </div>
      {done && <p role="status" className="mt-2 text-sm">Thanks for subscribing! (demo only, not stored)</p>}
    </form>
  );
}
