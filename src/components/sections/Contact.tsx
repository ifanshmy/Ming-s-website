import { contact, site } from "@/content/site";
import { T } from "@/lib/i18n";
import { SocialIcon } from "@/components/SocialIcon";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scallop wash-lilac p-3 pt-6 sm:p-5 sm:pt-8"
    >
      <div
        data-fx="card"
        className="on-dark mx-auto grid max-w-[90rem] gap-14 rounded-[2rem] bg-surface-dark px-6 py-16 text-on-dark sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-16 lg:py-28"
      >
        <div className="lg:col-span-5">
          <Reveal>
            <p className="sticker">
              <T v={contact.label} />
            </p>
          </Reveal>
          <h2
            id="contact-title"
            className="mt-3 font-display text-display tracking-[-0.03em]"
          >
            <T
              v={contact.title}
              render={(s) => (
                <SplitText
                  text={s}
                  trail={<span className="text-accent-soft">.</span>}
                />
              )}
            />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-[26rem] text-lead text-on-dark-muted">
              <T v={contact.body} />
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <dl className="mt-10 grid gap-5 text-sm">
              <div>
                <dt className="text-sm font-semibold text-on-dark-muted">
                  <T v={contact.email} />
                </dt>
                <dd className="mt-1">
                  <a
                    className="font-display text-xl italic hover:text-accent-soft"
                    href={`mailto:${site.email}`}
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-on-dark-muted">
                  <T v={contact.phone} />
                </dt>
                <dd className="mt-1">
                  <a
                    className="font-display text-xl italic hover:text-accent-soft"
                    href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                  >
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-on-dark-muted">
                  <T v={contact.elsewhere} />
                </dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {site.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      title={s.label}
                      className="grid h-12 w-12 place-items-center rounded-full border border-on-dark/25 transition duration-200 ease-entrance hover:-translate-y-0.5 hover:border-accent-soft hover:bg-accent-soft hover:text-foreground"
                    >
                      <SocialIcon name={s.label} />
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
