"use client";

import { useState, type FormEvent } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!email.includes("@")) {
      setError("اكتب بريدًا إلكترونيًا صحيحًا، مثل name@example.com");
      return;
    }
    if (password.length < 6) {
      setError("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }

    setLoading(true);
    try {
      // TODO: اربط هذا الجزء بالخادم الخاص بك، مثال:
      // const res = await fetch("/api/login", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email, password }),
      // });
      // if (!res.ok) throw new Error();
      await new Promise((r) => setTimeout(r, 800)); // محاكاة مؤقتة
      alert("تم تسجيل الدخول (تجريبي)");
    } catch {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    } finally {
      setLoading(false);
    }
  }

  function handleGoogle() {
    // TODO: اربطه لاحقًا بمكتبة مثل NextAuth / Auth.js
    alert("تسجيل الدخول عبر Google (سيتم ربطه لاحقًا)");
  }

  return (
    <div
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#F3F5F7] px-4 py-10"
    >
      <main className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm ring-1 ring-black/5 sm:p-10">
        <h1 className="text-2xl font-bold text-[#14213D]">تسجيل الدخول</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          أدخل بياناتك للوصول إلى حسابك.
        </p>

        <button
          type="button"
          onClick={handleGoogle}
          className="mt-8 flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
        >
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
            <path
              fill="#EA4335"
              d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"
            />
            <path
              fill="#4285F4"
              d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"
            />
            <path
              fill="#FBBC05"
              d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.9-6.1z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"
            />
          </svg>
          المتابعة باستخدام Google
        </button>

        <div className="my-6 flex items-center gap-4 text-xs text-slate-500">
          <span className="h-px flex-1 bg-slate-200" />
          أو بالبريد الإلكتروني
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-800"
            >
              البريد الإلكتروني
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-left text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-2 focus:outline-offset-0 focus:outline-[#0F766E]/30"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="password"
                className="text-sm font-medium text-slate-800"
              >
                كلمة المرور
              </label>
              <a
                href="/forgot-password"
                className="text-sm text-[#0F766E] hover:underline"
              >
                نسيت كلمة المرور؟
              </a>
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 pr-4 pl-16 text-left text-sm text-slate-900 focus:border-[#0F766E] focus:outline-2 focus:outline-offset-0 focus:outline-[#0F766E]/30"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-pressed={showPassword}
                className="absolute inset-y-0 left-3 my-auto h-8 rounded-md px-2 text-xs font-medium text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-[#0F766E]"
              >
                {showPassword ? "إخفاء" : "إظهار"}
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-xl bg-[#14213D] text-sm font-semibold text-white transition-colors hover:bg-[#1d3159] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-slate-600">
          ليس لديك حساب؟{" "}
          <a
            href="/register"
            className="font-medium text-[#0F766E] hover:underline"
          >
            أنشئ حسابًا
          </a>
        </p>
      </main>
    </div>
  );
}