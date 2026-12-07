import { useStore } from "./store";
import { Icon } from "./ui";

export default function Success() {
  const { order, go } = useStore();
  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-black text-white"><Icon name="check" size={28} /></span>
      <h1 className="mt-6 text-4xl font-medium tracking-tight">Thank you for your order</h1>
      <p className="mt-3 text-neutral-500">Order <b className="text-black">{order || "KS-000000"}</b> is confirmed. We have sent the details to your email.</p>
      <button onClick={() => go({ page: "home" })} className="mt-8 rounded-full bg-black px-8 py-3.5 text-sm font-medium text-white">Back to home</button>
    </section>
  );
}
