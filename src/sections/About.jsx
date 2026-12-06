import { about, profile, timeline, timelineExtra } from '../data/content'

/** 参考图标题右侧的小王冠装饰 */
function Crown() {
  return (
    <svg className="about2__crown" viewBox="0 0 44 34" aria-hidden="true">
      <path d="M2 27 L4.5 7 L15 18 L22 4 L29 18 L39.5 7 L42 27 Z" />
      <rect x="2" y="29" width="40" height="3" rx="1.5" />
      <circle cx="22" cy="1.5" r="1.6" />
    </svg>
  )
}

function TimelineItem({ item }) {
  return (
    <article className={`about2__tl-item${item.faded ? ' is-faded' : ''}`}>
      <span className="about2__tl-date mono">{item.period}</span>
      <h5>{item.org}</h5>
      <p>{item.desc}</p>
      <span className="about2__tl-tag mono">{item.tag}</span>
      {item.current && <span className="about2__tl-current mono">CURRENT</span>}
    </article>
  )
}

export default function About() {
  return (
    <section id="about" className="about2">
      <div className="about2__frame">
        <div className="about2__glow" aria-hidden="true" />
        <span className="about2__edge" aria-hidden="true" />

        <div className="about2__inner">
          <header className="about2__head" data-reveal>
            <div>
              <h2 className="about2__title">
                WORK EXPERIENCE
                <Crown />
              </h2>
              <p className="about2__sub">个人经历</p>
            </div>
            <span className="about2__head-id mono">01 / ABOUT PROFILE</span>
          </header>

          <div className="about2__grid">
            <figure className="about2__portrait" data-reveal>
              <div className="about2__portrait-inner">
                <img src="media/portrait-wye.jpg" alt="王元恩本人形象照" loading="lazy" />
              </div>
              <figcaption className="mono">
                <span>FIG. 01 — {profile.nameEn}</span>
                <span>{profile.cityEn}</span>
              </figcaption>
            </figure>

            <div className="about2__body" data-reveal data-delay="1">
              <span className="about2__kicker mono">{about.kicker}</span>
              <h3 className="about2__hello">
                Hi, I am <em>{about.helloName}</em><span className="about2__bang">!</span>
              </h3>
              <p className="about2__intro">{about.intro}</p>

              <div className="about2__meta">
                {about.meta.map((m) => (
                  <div className="about2__meta-item" key={m.label}>
                    <span className="mono">{m.label}</span>
                    {m.href ? <a href={m.href}>{m.value}</a> : <b>{m.value}</b>}
                  </div>
                ))}
              </div>

              <div className="about2__numbers">
                {about.numbers.map((n) => (
                  <div className="about2__num" key={n.value}>
                    <strong>{n.value}</strong>
                    <span>{n.label}</span>
                    <em className="mono">{n.en}</em>
                  </div>
                ))}
              </div>

              <div className="about2__available">
                <span className="mono">{about.availableLabel}</span>
                <div className="about2__tags">
                  {about.tags.map((t, i) => (
                    <span className={i === 0 ? 'is-hot' : ''} key={t}>
                      {i === 0 && <i className="live-dot" />}
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="about2__side-note">
                <span className="live-dot" /> {about.sideNote}
              </div>
            </div>
          </div>

          <div className="about2__exp" data-reveal>
            <div className="about2__exp-head">
              <span className="mono">{about.expLabel}</span>
              <h4>{about.expTitle}</h4>
            </div>
            <div className="about2__rule" aria-hidden="true">
              <span>+</span><span>+</span><span>+</span>
            </div>
            <div className="about2__tl">
              {timeline.map((item) => (
                <TimelineItem item={item} key={item.period} />
              ))}
              <TimelineItem item={timelineExtra} />
              <div className="about2__tl-empty" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
