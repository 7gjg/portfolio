import { contact, profile } from '../data/content'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact__bg" aria-hidden="true">
        <img src="media/contact.jpg" alt="" />
      </div>
      <div className="contact__veil" aria-hidden="true" />
      <div className="contact__grid" aria-hidden="true" />

      <div className="contact__inner shell">
        <div className="contact__top mono">
          <span><i className="live-dot" /> {contact.topLabel}</span>
          <span>{profile.availability}</span>
        </div>

        <div className="contact__main">
          <p className="contact__eyebrow mono" data-reveal>{contact.eyebrow}</p>
          <h2 className="contact__title" data-reveal>
            {contact.headline}<span> </span><em>{contact.headlineAccent}</em>
          </h2>
          <p className="contact__en mono" data-reveal>{contact.headlineEn}</p>
          <p className="contact__note" data-reveal>{contact.note}</p>

          <div className="contact__actions" data-reveal>
            <a className="btn btn--solid btn--lg" href={`mailto:${profile.email}`} data-magnetic>
              {contact.ctaMail} <span className="btn__arrow">↗</span>
            </a>
            <a className="btn btn--outline btn--lg" href={profile.phoneHref} data-magnetic>
              {contact.ctaPhone} <span className="btn__arrow">→</span>
            </a>
          </div>
        </div>

        <a className="contact__email" href={`mailto:${profile.email}`} data-reveal>
          <span className="contact__email-text">{profile.email}</span>
          <span className="contact__email-arrow">↗</span>
        </a>

        <div className="contact__bottom mono">
          <span>{contact.footerNote}</span>
          <div className="contact__bottom-links">
            <a href={profile.phoneHref}>{profile.phone}</a>
            <a href="#home">{contact.backToTop}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
