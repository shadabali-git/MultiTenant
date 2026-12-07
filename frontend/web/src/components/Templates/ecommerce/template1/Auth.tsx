"use client";
import { useState } from "react";
import { useStore } from "./store";
import { IMAGES } from "./data";
import { Field } from "./ui";

export default function Auth() {
  const { route, go, signIn } = useStore();
  const [mode, setMode] = useState(route.mode ?? "signup");
  const up = mode === "signup";

  return (
    <section className="mx-auto grid max-w-[1440px] gap-8 px-5 py-10 md:px-14 lg:grid-cols-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMAGES.model[0]} alt="" width={800} height={1100} className="hidden h-[640px] w-full rounded-3xl object-cover lg:block" />
      <div className="mx-auto flex w-full max-w-md flex-col justify-center">
        <h1 className="text-4xl font-medium tracking-tight">{up ? "Create your account" : "Welcome back"}</h1>
        <p className="mt-2 text-neutral-500">{up ? "Save your wishlist and check out faster." : "Sign in to see your orders and wishlist."}</p>

        <form onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const email = String(f.get("email"));
          signIn({ name: String(f.get("name") || email.split("@")[0]), email });
          go({ page: "home" });
        }} className="mt-8 space-y-4">
          {up && <Field label="Full name" name="name" required autoComplete="name" />}
          <Field label="Email" name="email" type="email" required autoComplete="email" />
          <Field label="Password" name="password" type="password" required minLength={6} autoComplete={up ? "new-password" : "current-password"} />
          <button className="w-full rounded-full bg-black py-3.5 text-sm font-medium text-white hover:bg-neutral-800">{up ? "Sign up" : "Sign in"}</button>
        </form>

        <p className="mt-6 text-sm text-neutral-600">
          {up ? "Already have an account?" : "New to KOSIS?"}{" "}
          <button onClick={() => setMode(up ? "signin" : "signup")} className="font-medium text-black underline underline-offset-4">{up ? "Sign in" : "Create account"}</button>
        </p>
      </div>
    </section>
  );
}
