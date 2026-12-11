import type { Metadata } from "next";
import { Header, Footer } from "@/components/Chrome";
import { privacy, privacyUpdated } from "@/data/privacy";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy policy, Ayussetu",
  description:
    "What personal and health data the Ayussetu apps collect, why, who it is shared with, how long it is kept and how to delete it.",
};

/* Same layout as /legal: a contents list on the left, sections with their
   own anchors on the right. */
export default function Privacy() {
  return (
    <>
      <Header overlay />
      <main className="bg-paper">
        <PageHero
          eyebrow="Privacy policy"
          title="Your data,"
          accent="and how we handle it"
          lede={`For the Ayussetu app, the Ayussetu Doctor app and this website. Last updated ${privacyUpdated}.`}
        />
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <div className="grid gap-12 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
            <div className="md:sticky md:top-28 md:self-start">
              <p className="eyebrow hidden text-mute md:block">On this page</p>
              <nav className="mt-4 hidden md:block">
                <ul className="space-y-2 text-[0.88rem]">
                  {privacy.map((s) => (
                    <li key={s.slug}>
                      <a className="text-slate transition hover:text-navy" href={`#${s.slug}`}>
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="divide-y divide-line border-y border-line">
              {privacy.map((s) => (
                <section key={s.slug} id={s.slug} className="scroll-mt-28 py-8">
                  <h2 className="font-display text-[1.6rem] leading-snug text-ink">{s.title}</h2>
                  {s.body.length === 1 ? (
                    <p className="mt-3 text-[0.96rem] leading-relaxed text-slate">{s.body[0]}</p>
                  ) : (
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-[0.96rem] leading-relaxed text-slate">
                      {s.body.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
