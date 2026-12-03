"use client";
import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import LoginForm from "@/components/auth/LoginForm";
import RegisterPlatformForm from "@/components/auth/RegisterPlatformForm";

/** "back" = arrow on the top left of the screen, "cross" = X on the top right. Change this one word to switch. */
const CLOSE_STYLE: "back" | "cross" = "back";

/**
 * Restyles the existing forms from this page only (no changes to LoginForm / RegisterPlatformForm):
 * dark inputs, a white pill button, and tighter spacing to keep the form short.
 * Remove this string if you later restyle the form components themselves.
 */
const FORM_SKIN = [
  "[&_form]:space-y-3 [&_form]:gap-3",
  "[&_label]:text-xs [&_label]:text-neutral-400",
  "[&_input]:rounded-lg [&_input]:border-white/10 [&_input]:bg-white/5 [&_input]:py-2 [&_input]:text-sm [&_input]:text-neutral-100 [&_input]:outline-none",
  "[&_input]:placeholder:text-neutral-600 [&_input:focus]:border-white/30",
  "[&_select]:rounded-lg [&_select]:border-white/10 [&_select]:bg-ink-950 [&_select]:py-2 [&_select]:text-sm [&_select]:text-neutral-100",
  "[&_button:not([type=button])]:rounded-full [&_button:not([type=button])]:bg-white [&_button:not([type=button])]:py-2 [&_button:not([type=button])]:text-sm [&_button:not([type=button])]:text-neutral-950",
  "[&_button:not([type=button])]:transition-colors [&_button:not([type=button])]:hover:bg-white/90",
].join(" ");

/** Sits outside the card. Returns the visitor to the page they came from, or home if there is no history. */
function CloseControl() {
  const router = useRouter();
  const goBack = useCallback(() => {
    if (window.history.length > 1) router.back();
    else router.push("/");
  }, [router]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && goBack();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [goBack]);

  const isBack = CLOSE_STYLE === "back";
  return (
    <button
      onClick={goBack}
      aria-label={isBack ? "Go back" : "Close"}
      className={`fixed top-4 z-10 grid size-10 place-items-center rounded-full border border-white/10 bg-ink-900/60 text-neutral-300 backdrop-blur-md transition-colors hover:bg-white/10 hover:text-white ${isBack ? "left-4" : "right-4"}`}
    >
      {isBack ? <ArrowLeft size={18} /> : <X size={18} />}
    </button>
  );
}

function AuthContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLogin, setIsLogin] = useState(false);

  useEffect(() => {
    if (searchParams.get("login") === "true") {
      setIsLogin(true);
    }
  }, [searchParams]);

  // replace (not push) keeps history clean, so Back still returns to the page before /auth.
  const switchMode = (login: boolean) => {
    setIsLogin(login);
    router.replace(login ? "/auth?login=true" : "/auth", { scroll: false });
  };

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <Link href="/" className="inline-flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid size-6 place-items-center rounded-md bg-white text-[13px] font-bold text-black">A</span>
          Atlas
        </Link>
        <div role="tablist" aria-label="Account mode" className="flex rounded-full border border-white/10 bg-white/5 p-0.5">
          {([false, true] as const).map((login) => {
            const on = isLogin === login;
            return (
              <button
                key={String(login)}
                role="tab"
                aria-selected={on}
                onClick={() => switchMode(login)}
                className={`relative rounded-full px-3 py-1 text-xs font-medium transition-colors ${on ? "text-white" : "text-mute hover:text-white"}`}
              >
                {on && (
                  <motion.span
                    layoutId="auth-pill"
                    className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/20"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative">{login ? "Log in" : "Register"}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={isLogin ? "login" : "register"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="mt-5"
        >
          <h1 className="font-instrument text-xl font-semibold tracking-tight text-paper">
            {isLogin ? "Welcome back" : "Register your business"}
          </h1>
          <p className="mt-1 text-xs text-mute">
            {isLogin ? "Sign in to manage your workspace" : "Pick a vertical and get your subdomain"}
          </p>
        </motion.div>
      </AnimatePresence>

      <div className={`mt-4 ${FORM_SKIN}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={isLogin ? "login-form" : "register-form"}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {isLogin ? <LoginForm /> : <RegisterPlatformForm />}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}

export default function AuthPage() {
  return (
    <main className="relative grid min-h-screen place-items-center px-4 py-16 text-paper">
      <CloseControl />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
        className="w-full max-w-sm rounded-2xl border border-white/10 bg-ink-900/70 p-5 shadow-[0_30px_100px_-40px_rgba(110,120,255,0.35)] backdrop-blur-xl"
      >
        <Suspense fallback={<div className="py-12 text-center text-sm text-mute" aria-busy="true">Loading...</div>}>
          <AuthContent />
        </Suspense>
      </motion.div>
    </main>
  );
}