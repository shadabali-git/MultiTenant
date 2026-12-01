"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import LoginForm from "@/components/auth/LoginForm";
import RegisterPlatformForm from "@/components/auth/RegisterPlatformForm";
import Link from "next/link";

export default function AuthPage() {
  const searchParams = useSearchParams();
  const [isLogin, setIsLogin] = useState(false);

  useEffect(() => {
    if (searchParams.get("login") === "true") {
      setIsLogin(true);
    }
  }, [searchParams]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12 dark:bg-zinc-950">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-white p-8 shadow-xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        <div className="text-center">
          <Link href="/" className="inline-block mb-4 font-bold text-lg tracking-tight">
            <span className="grid size-8 place-items-center rounded-md bg-indigo-600 text-white mx-auto mb-1 text-base">A</span>Atlas SaaS
          </Link>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            {isLogin ? "Welcome back" : "Register your business"}
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            {isLogin ? "Enter your credentials to manage your tenant workspace" : "Pick your vertical, get your subdomain & start in minutes"}
          </p>
        </div>

        {isLogin ? <LoginForm /> : <RegisterPlatformForm />}

        <div className="text-center pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-500 transition-colors"
          >
            {isLogin ? "Don't have a business account? Register" : "Already have an account? Log in"}
          </button>
        </div>
      </div>
    </div>
  );
}
