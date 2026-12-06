export default function Contact() {
  const field = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200";
  return (
    <section id="contact" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-2">
      <div>
        <h2 className="text-4xl font-extrabold tracking-tight">Get in touch</h2>
        <p className="mt-3 max-w-md text-slate-600">Questions about admissions or a campus visit? Send us a message and we will reply within one working day.</p>
        <dl className="mt-8 space-y-4">
          <div><dt className="font-bold">Address</dt><dd className="text-slate-600">123 School Road, Your City, State 000000</dd></div>
          <div><dt className="font-bold">Phone</dt><dd className="text-slate-600">+91 00000 00000</dd></div>
          <div><dt className="font-bold">Email</dt><dd className="text-slate-600">admissions@bluewave.school</dd></div>
        </dl>
      </div>

      {/* Hook this form to your API route or email service later */}
      <form className="space-y-4 rounded-3xl bg-blue-50 p-6 md:p-8">
        <label className="block"><span className="mb-1 block text-sm font-semibold">Parent name</span><input type="text" required className={field} /></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Phone</span><input type="tel" required className={field} /></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">Message</span><textarea rows={4} className={field} /></label>
        <button type="submit" className="rounded-full bg-blue-800 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-900">Send message</button>
      </form>
    </section>
  );
}
