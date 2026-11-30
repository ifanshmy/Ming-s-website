import { contact, site } from "@/content/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="wash-lilac p-3 sm:p-5">
      <div className="mx-auto grid max-w-[90rem] gap-14 on-dark rounded-[2rem] bg-surface-dark px-6 py-16 text-on-dark sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-16 lg:py-28">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="sticker">{contact.label}</p>
          </Reveal>
          <h2 id="contact-title" className="mt-5 font-display text-display tracking-[-0.03em]">
            <SplitText text={contact.title} trail={<span className="text-accent-soft">.</span>} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-[26rem] text-lead text-on-dark-muted">{contact.body}</p>
          </Reveal>
          <Reveal delay={0.3}>
            <dl className="mt-10 grid gap-5 text-sm">
              <div>
                <dt className="text-sm font-semibold text-on-dark-muted">Email</dt>
                <dd className="mt-1"><a className="font-display text-xl italic hover:text-accent-soft" href={`mailto:${site.email}`}>{site.email}</a></dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-on-dark-muted">Phone</dt>
                <dd className="mt-1"><a className="font-display text-xl italic hover:text-accent-soft" href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a></dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-on-dark-muted">Elsewhere</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {site.socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-on-dark/25 px-4 py-2 transition-colors duration-150 ease-entrance hover:border-accent-soft hover:text-accent-soft">
                      {s.label}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
