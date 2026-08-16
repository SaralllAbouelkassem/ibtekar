"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      setError("Incorrect email or password.");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-navy px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg2 shadow-cardHover p-8 w-full max-w-sm"
      >
        <h1 className="font-mono text-lg text-navy mb-1">Staff Login</h1>
        <p className="text-sm text-slate-500 mb-6">Ibtekar Training &amp; Development Center</p>

        <label className="block text-xs font-mono font-semibold text-navy mb-1.5" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-3 py-2.5 rounded-md border border-steelLight bg-paper focus:outline-none focus:border-blueDeep"
        />

        <label className="block text-xs font-mono font-semibold text-navy mb-1.5" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 px-3 py-2.5 rounded-md border border-steelLight bg-paper focus:outline-none focus:border-blueDeep"
        />

        {error && <p className="text-sm text-danger mb-4">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-navy text-white font-mono text-sm font-semibold py-2.5 rounded-full hover:opacity-90 disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
