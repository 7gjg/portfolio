import { useEffect, useState } from 'react'

/** 右侧细进度轴，兼作章节刻度 */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="progress" aria-hidden="true">
      <span className="progress__label">SCROLL</span>
      <span className="progress__track">
        <span className="progress__fill" style={{ transform: `scaleY(${progress})` }} />
      </span>
      <span className="progress__pct mono">{String(Math.round(progress * 100)).padStart(2, '0')}</span>
    </div>
  )
}
