import { Card, PageTitle } from "./ui";
import { IMAGES, student } from "./data";

export default function Profile() {
  const details = [
    ["Admission no.", student.admissionNo], ["Date of birth", student.dob],
    ["Blood group", student.blood], ["House", student.house],
    ["Class teacher", student.classTeacher], ["Roll no.", student.roll],
  ];
  return (
    <>
      <PageTitle title="My profile" sub="Details the school has on record. Ask the front office to change anything." />

      <div className="overflow-hidden rounded-2xl border border-[#e3ddcf] bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMAGES.cover} alt="" width={1200} height={300} className="h-36 w-full object-cover md:h-48" />
        <div className="flex flex-col gap-4 px-6 pb-6 md:flex-row md:items-end">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMAGES.avatar} alt={student.name} width={200} height={200} className="-mt-14 h-28 w-28 rounded-2xl border-4 border-white object-cover" />
          <div className="flex-1">
            <h2 className="font-display text-2xl font-semibold">{student.name}</h2>
            <p className="text-[#5c6b62]">Class {student.class} · Roll {student.roll}</p>
          </div>
          <button className="rounded-xl border border-[#14382b] px-5 py-2.5 font-semibold text-[#14382b] hover:bg-[#eef3ec]">Request a change</button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Student details">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
            {details.map(([k, v]) => (
              <div key={k}><dt className="text-sm text-[#5c6b62]">{k}</dt><dd className="font-semibold">{v}</dd></div>
            ))}
          </dl>
        </Card>

        <Card title="Parent / guardian">
          <dl className="space-y-4">
            <div><dt className="text-sm text-[#5c6b62]">Name</dt><dd className="font-semibold">{student.guardian}</dd></div>
            <div><dt className="text-sm text-[#5c6b62]">Phone</dt><dd className="font-semibold">{student.phone}</dd></div>
            <div><dt className="text-sm text-[#5c6b62]">Email</dt><dd className="font-semibold">{student.email}</dd></div>
            <div><dt className="text-sm text-[#5c6b62]">Address</dt><dd className="font-semibold">{student.address}</dd></div>
          </dl>
        </Card>

        <Card title="Clubs and interests" className="lg:col-span-2">
          <ul className="flex flex-wrap gap-2">
            {student.interests.map((i) => (
              <li key={i} className="rounded-full bg-[#eef3ec] px-4 py-2 text-sm font-medium text-[#14382b]">{i}</li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
