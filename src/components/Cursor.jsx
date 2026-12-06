import { useEffect, useRef } from 'react'

/** 细准星光标：仅在精确指针设备启用，不影响触屏 */
export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    let raf

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`
    }
    const onOver = (e) => {
      const interactive = e.target.closest('a, button, [data-cursor]')
      ringRef.current?.classList.toggle('is-active', Boolean(interactive))
    }
    // 鼠标第一次移动前不显示，避免加载时「假光标」停在屏幕中央
    const reveal = () => {
      dotRef.current?.classList.add('is-ready')
      ringRef.current?.classList.add('is-ready')
    }
    const loop = () => {
      rx += (mx - rx) * 0.15
      ry += (my - ry) * 0.15
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousemove', reveal, { once: true, passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    loop()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousemove', reveal)
      window.removeEventListener('mouseover', onOver)
    }
  }, [])

  return (
    <>
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
    </>
  )
}
