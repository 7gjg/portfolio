import { useEffect, useRef, useState } from 'react'
import { workCategories } from '../data/content'
import SectionHead from '../components/SectionHead'

const cover = (slug) => `media/covers/${slug}.jpg`
const videoSrc = (slug) => `media/videos/${slug}.mp4`
const pad = (n) => String(n).padStart(2, '0')
const fmt = (s) => {
  const v = Number.isFinite(s) && s > 0 ? s : 0
  return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(Math.floor(v % 60)).padStart(2, '0')}`
}

/** Cover Flow：按与当前项的相对位置计算缩放 / 位移 / 明暗 */
function cardStyle(signed, total) {
  const abs = Math.abs(signed)
  if (abs > 2) {
    return {
      transform: `translate(-50%, -50%) translateX(${signed * 300}px) scale(0.48)`,
      opacity: 0, zIndex: 0, filter: 'brightness(0.3)', pointerEvents: 'none',
    }
  }
  const scale = signed === 0 ? 1 : abs === 1 ? 0.72 : 0.56
  return {
    transform: `translate(-50%, -50%) translateX(${signed * (total <= 2 ? 300 : 350)}px) scale(${scale})`,
    opacity: signed === 0 ? 1 : abs === 1 ? 0.58 : 0.2,
    zIndex: 10 - abs,
    filter: signed === 0 ? 'none' : `brightness(${abs === 1 ? 0.62 : 0.42}) saturate(0.85)`,
  }
}

export default function Works() {
  const [activeCat, setActiveCat] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [muted, setMuted] = useState(true)
  const [time, setTime] = useState(0)
  const [dur, setDur] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)
  const videoRef = useRef(null)

  const items = activeCat ? activeCat.items : []
  const total = items.length
  const current = items[activeIndex]

  const open = (cat) => {
    setActiveCat(cat)
    setActiveIndex(0)
    setMuted(true)
  }
  const close = () => setActiveCat(null)
  const go = (dir) => setActiveIndex((i) => (i + dir + total) % total)

  useEffect(() => {
    if (!activeCat) return
    const onKey = (e) => {
      if (e.key === 'Escape') { setActiveCat(null); return }
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i - 1 + total) % total)
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % total)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [activeCat, total])

  /* 换片时清空上一支的进度与时长 */
  useEffect(() => {
    setTime(0)
    setDur(0)
    setEnded(false)
  }, [activeIndex, activeCat])

  /* 自动起播；静音状态单独同步，不打断播放 */
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const p = v.play()
    if (p && typeof p.catch === 'function') p.catch(() => {})
  }, [activeIndex, activeCat])

  useEffect(() => {
    const v = videoRef.current
    if (v) v.muted = muted
  }, [muted])

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (ended) {
      v.currentTime = 0
      setEnded(false)
      v.play().catch(() => {})
      return
    }
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  const seek = (e) => {
    const t = Number(e.target.value)
    const v = videoRef.current
    if (!v || !Number.isFinite(dur) || dur <= 0) return
    v.currentTime = t
    setTime(t)
    if (t < dur) setEnded(false)
  }

  const fullscreen = () => {
    const v = videoRef.current
    if (!v) return
    if (document.fullscreenElement) document.exitFullscreen?.()
    else (v.requestFullscreen || v.webkitRequestFullscreen)?.call(v)
  }

  return (
    <section id="works" className="section works2">
      <div className="shell">
        <SectionHead
          index="02"
          en="SELECTED WORK / CATEGORIES"
          zh="作品分类"
          note="按影片类型浏览，点击任一类播放该类作品"
        />

        <div className="works2__intro" data-reveal>
          <p>21 支片子，分在 5 个类别里。<br className="only-pc" />点开任意一类，看完整成片。</p>
          <span className="mono">21 FILMS — 05 CATEGORIES</span>
        </div>

        <div className="works2__grid">
          {workCategories.map((cat, i) => (
            <button
              className={`cat cat--${cat.span}`}
              key={cat.id}
              onClick={() => open(cat)}
              data-reveal
              data-delay={i % 3}
              data-cursor
              data-glare
              aria-label={`播放「${cat.name}」类的 ${cat.items.length} 支作品`}
            >
              <span className="cat__top mono">
                <span>/ {cat.index}</span>
                <span>{pad(cat.items.length)} FILMS</span>
              </span>

              <span className="cat__covers">
                {cat.items.slice(0, 3).map((it) => (
                  <img src={cover(it.slug)} alt="" loading="lazy" key={it.slug} />
                ))}
              </span>

              <span className="cat__body">
                <span className="cat__name">{cat.name}</span>
                <span className="cat__en mono">{cat.en}</span>
                <span className="cat__desc">{cat.desc}</span>
              </span>

              <span className="cat__cta">
                <span>播放该类作品</span>
                <b>↗</b>
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeCat && current && (
        <div className="reel-overlay" onClick={close} role="dialog" aria-modal="true" aria-label={`${activeCat.name} 作品展示`}>
          <div className="reel" onClick={(e) => e.stopPropagation()}>
            <div className="reel__grid" aria-hidden="true" />

            <header className="reel__head">
              <div className="reel__brand">
                <span className="reel__brand-sub mono">REELS</span>
                <h3>SELECTED WORKS</h3>
              </div>
              <div className="reel__cat">
                <span className="mono">CATEGORY / {activeCat.index}</span>
                <strong>{activeCat.name}</strong>
                <em>{activeCat.en}</em>
              </div>
              <button className="reel__close mono" onClick={close} aria-label="关闭">CLOSE <span>✕</span></button>
            </header>

            <div className="reel__stage">
              <button className="reel__arrow reel__arrow--left" onClick={() => go(-1)} aria-label="上一个作品">←</button>

              {items.map((item, i) => {
                const rel = (i - activeIndex + total) % total
                const signed = rel > total / 2 ? rel - total : rel
                const isCurrent = i === activeIndex
                return (
                  <button
                    className={`reel__card${isCurrent ? ' is-current' : ''}`}
                    key={item.slug}
                    style={cardStyle(signed, total)}
                    onClick={() => !isCurrent && setActiveIndex(i)}
                    aria-label={isCurrent ? `正在播放 ${item.title}` : `切换到 ${item.title}`}
                  >
                    {isCurrent ? (
                      <>
                        <img className="reel__backdrop" src={cover(current.slug)} alt="" aria-hidden="true" />
                        <video
                          key={current.slug}
                          ref={videoRef}
                          className="reel__video"
                          src={videoSrc(current.slug)}
                          autoPlay
                          muted={muted}
                          playsInline
                          preload="metadata"
                          onLoadedMetadata={(e) => setDur(e.currentTarget.duration || 0)}
                          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                          onPlay={() => setPlaying(true)}
                          onPause={() => setPlaying(false)}
                          onEnded={() => { setPlaying(false); setEnded(true) }}
                        />
                      </>
                    ) : (
                      <img src={cover(item.slug)} alt={item.title} loading="lazy" />
                    )}
                    <span className="reel__card-label mono">{pad(i + 1)} / {pad(total)}</span>
                  </button>
                )
              })}

              <button className="reel__arrow reel__arrow--right" onClick={() => go(1)} aria-label="下一个作品">→</button>
            </div>

            <footer className="reel__foot">
              <div className="reel__info">
                <span className="mono">
                  正在播放 — {activeCat.name}
                  <em className="reel__badge">完整时长 {dur > 0 ? fmt(dur) : ''}</em>
                </span>
                <h4>{current.title}</h4>
                <p>{activeCat.desc}</p>
              </div>
              <div className="reel__controls">
                <div className="reel__seek-row">
                  <span className="mono">{fmt(time)}</span>
                  <input
                    className="reel__seek"
                    type="range"
                    min="0"
                    max={dur || 0}
                    step="0.1"
                    value={Math.min(time, dur || 0)}
                    onChange={seek}
                    disabled={!dur}
                    style={{ '--progress': `${dur > 0 ? (time / dur) * 100 : 0}%` }}
                    aria-label="播放进度"
                  />
                  <span className="mono">{dur > 0 ? fmt(dur) : '--:--'}</span>
                </div>
                <div className="reel__dots" aria-label="作品进度">
                  {items.map((item, i) => (
                    <span
                      className={i === activeIndex ? 'is-on' : ''}
                      key={item.slug}
                      onClick={() => setActiveIndex(i)}
                      role="button"
                      tabIndex={0}
                      aria-label={`第 ${i + 1} 支：${item.title}`}
                    />
                  ))}
                </div>
                <div className="reel__buttons">
                  <button onClick={() => go(-1)} aria-label="上一支作品">← 上一支</button>
                  <button onClick={togglePlay} aria-label={ended ? '重播' : playing ? '暂停' : '播放'}>
                    {ended ? '↻ 重播' : playing ? '❚❚ 暂停' : '▶ 播放'}
                  </button>
                  <button onClick={() => setMuted((m) => !m)} aria-label={muted ? '开启声音' : '静音'}>
                    {muted ? '声音已关' : '声音已开'}
                  </button>
                  <button onClick={fullscreen} aria-label="全屏">⛶ 全屏</button>
                  <button onClick={() => go(1)} aria-label="下一支作品">下一支 →</button>
                </div>
              </div>
            </footer>
          </div>
        </div>
      )}
    </section>
  )
}
