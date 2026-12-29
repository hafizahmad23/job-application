import type { Metadata } from "next";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Terms & Refund Policy" };

export default async function TermsPage() {
  const s = await getSettings();
  const sections: [string, string[]][] = [
    [
      "1. Service ki tafseel",
      [
        `RozgarHub PK ek online application-handling service hai. Har application ke liye Rs ${s.fee} service fee li jati hai jis mein form processing, details verification aur status tracking shamil hai.`,
        "Hum employer nahi hain. Job listings aur selection ka final faisla employer ke paas hota hai.",
      ],
    ],
    [
      "2. Job ki guarantee",
      ["Application fee ada karne se job ya interview ki guarantee nahi di jati. Koi bhi aisa daawa karne wala platform ya agent se hoshiyar rahein."],
    ],
    [
      "3. Payment ka tareeqa",
      [
        "Fee sirf us account par bhejein jo Apply page par dikhaya jata hai (JazzCash, Easypaisa ya Bank Transfer).",
        "Payment ke baad sahi Transaction ID submit karna zaroori hai. Ghalat ya duplicate TID par application reject ho sakti hai.",
      ],
    ],
    [
      "4. Refund policy",
      [
        "Agar aap ne ghalti se do dafa payment ki ho, ya payment ke baad humari taraf se application process nahi ho saki, to aap refund ke haqdar hain.",
        "Refund ki request payment ke 7 din ke andar support email ya WhatsApp par bheji jaye, Transaction ID ke sath.",
        "Jo application verify ho kar employer ko forward ho chuki ho, us ki fee wapas nahi hoti.",
      ],
    ],
    [
      "5. Aap ki maloomat",
      ["Aap ki di gayi maloomat (CNIC, contact details) sirf application process karne ke liye use hoti hai aur kisi teesre fareeq ko bechi nahi jati."],
    ],
    [
      "6. Rabta",
      [`Email: ${s.values.support_email} · WhatsApp: +${s.values.whatsapp}`],
    ],
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-brand-900">Terms &amp; Refund Policy</h1>
      <div className="mt-8 space-y-8">
        {sections.map(([h, ps]) => (
          <section key={h}>
            <h2 className="font-display text-xl font-bold text-brand-800">{h}</h2>
            {ps.map((p) => (
              <p key={p} className="mt-2 leading-relaxed text-[#33423b]">{p}</p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
