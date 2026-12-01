import Reveal from './Reveal'
import { privacySections, privacyUpdated } from '../content'

/**
 * The privacy policy body. Plain prose at a comfortable measure — this is the
 * one page on the site nobody should have to work to read, and the only one
 * where being skimmable matters more than looking designed.
 */
export default function Privacy() {
  return (
    <section className="px-gutter pb-28 md:pb-36">
      <div className="mx-auto max-w-[68ch]">
        <Reveal>
          <p className="text-[14px] text-ink-subtle">Last updated {privacyUpdated}</p>
        </Reveal>

        {privacySections.map((section, i) => (
          <Reveal key={section.title} delay={Math.min(i * 0.04, 0.2)} className="mt-12 first:mt-10">
            <h2 className="font-display text-[1.35rem] text-ink" style={{ fontWeight: 600 }}>
              {section.title}
            </h2>
            <div className="mt-4 space-y-4">
              {section.body.map((para) => (
                <p key={para} className="text-[15.5px] leading-relaxed text-ink-muted">
                  {para}
                </p>
              ))}
            </div>
          </Reveal>
        ))}

        <Reveal delay={0.1} className="mt-14 border-t border-line pt-8">
          <p className="text-[15px] leading-relaxed text-ink-muted">
            Anything here you want explained or acted on, email{' '}
            <a href="mailto:roland@rolandwebdesign.co.za" className="text-accent-soft underline-offset-4 hover:underline">
              roland@rolandwebdesign.co.za
            </a>{' '}
            and you will get a person, not a form.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
