"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { isAdmin } from "@/lib/is-admin";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { data: signIn, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError(authError.message);
        return;
      }

      if (!(await isAdmin(supabase, signIn.user))) {
        await supabase.auth.signOut();
        setError("This account doesn't have admin access.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Failed to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-husk px-4">
      <div className="w-full max-w-sm">
        <Image
          src="/images/pasva-logo-header.png"
          alt="Pasva Global Commodities"
          width={1030}
          height={365}
          priority
          className="mx-auto h-12 w-auto mix-blend-multiply"
        />

        <div className="mt-10 rounded-lg border border-line bg-white p-8">
          <h1 className="text-2xl font-medium tracking-[-0.02em] text-forest">Sign in to the admin</h1>
          <p className="mt-2 text-sm text-moss">Manage products, product lines and inquiries.</p>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label htmlFor="admin-email" className="mb-2 block text-sm font-medium text-forest">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-line px-3.5 py-2.5 text-[15px] focus:border-forest focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="mb-2 block text-sm font-medium text-forest">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md border border-line py-2.5 pl-3.5 pr-20 text-[15px] focus:border-forest focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-controls="admin-password"
                  aria-pressed={showPassword}
                  className="absolute inset-y-1 right-1 rounded px-3 text-sm font-medium text-saffron-deep hover:bg-husk"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-md bg-[#fbeceb] px-3.5 py-2.5 text-sm text-[#8f2a1f]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-forest px-4 py-3 text-[15px] font-medium text-white transition-colors hover:bg-forest-deep disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center">
          <Link href="/" className="text-sm text-moss underline underline-offset-4 hover:text-forest">
            Back to the website
          </Link>
        </p>
      </div>
    </div>
  );
}
