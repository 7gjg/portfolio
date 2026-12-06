import { useEffect, useState } from 'react'
import { profile } from '../data/content'

/** 底部作品预览墙 —— 全部取自真实作品截帧 */
const strip = [
  { src: 'media/works/work-01.jpg', label: '五粮液 / 企业宣传片' },
  { src: 'media/works/work-02.jpg', label: 'AI 影像 / 广告' },
  { src: 'media/portrait.jpg', label: '影像截帧 / 人物' },
  { src: 'media/works/work-03.jpg', label: 'TVC / 产品' },
  { src: 'media/detail.jpg', label: '剪辑台 / 细节' },
  { src: 'media/works/work-04.jpg', label: '调色 / 影像' },
  { src: 'media/contact.jpg', label: '影像实验' },
]

function useClock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => {
      const d = new Date()
      setTime(
        [d.getHours(), d.getMinutes(), d.getSeconds()]
          .map((n) => String(n).padStart(2, '0'))
          .join(':'),
      )
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

function Spark({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 0 L57 38 L100 50 L57 62 L50 100 L43 62 L0 50 L43 38 Z" />
    </svg>
  )
}

export default function Hero() {
  const time = useClock()

  return (
    <section id="home" className="hero2">
      <div className="hero2__frame">
        <div className="hero2__media" aria-hidden="true">
          <video
            className="hero2__video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="media/hero-poster.jpg"
          >
            <source src="media/hero.mp4" type="video/mp4" />
          </video>
          <div className="hero2__veil" />
          <div className="hero2__aurora" />
          <div className="hero2__noise" />
        </div>

        <div className="hero2__content">
          <div className="hero2__eyebrow mono">
            <span className="live-dot" />
            <span>PORTFOLIO — 2026</span>
            <i />
            <span>{profile.cityEn}</span>
          </div>

          <h1 className="hero2__title">
            <span className="hero2__row hero2__row--one">
              {profile.nameEn}
              <Spark className="hero2__spark hero2__spark--lg" />
              <Spark className="hero2__spark hero2__spark--sm" />
            </span>
            <span className="hero2__row hero2__row--two">
              PORTFOLIO<em className="hero2__script">editor</em>
            </span>
          </h1>

          <div className="hero2__sub">
            <p>用剪辑节奏与 AI 工作流</p>
            <p>让每一支片子更准、更有辨识度</p>
          </div>

          <div className="hero2__actions">
            <a className="btn btn--solid" href="#works" data-magnetic>
              查看精选作品 <span className="btn__arrow">↗</span>
            </a>
            <a className="btn btn--ghost" href="#contact" data-magnetic>
              联系我 <span className="btn__arrow">→</span>
            </a>
          </div>
        </div>

        <div className="hero2__strip" aria-label="作品预览">
          {strip.map((item, i) => (
            <a
              className="strip-card"
              href="#works"
              key={item.src}
              style={{ '--i': i }}
              data-cursor
              title={item.label}
            >
              <img src={item.src} alt={item.label} loading="lazy" />
              <span className="strip-card__cap mono">{String(i + 1).padStart(2, '0')}</span>
            </a>
          ))}
        </div>

        <div className="hero2__footer mono">
          <a className="hero2__scroll" href="#about">
            <span className="hero2__scroll-line" />
            <span>向下滚动</span>
            <span>SCROLL TO EXPLORE</span>
          </a>
          <span>{profile.cityEn} · {time} GMT+8</span>
          <span>01 / 05</span>
        </div>
      </div>
    </section>
  )
}
