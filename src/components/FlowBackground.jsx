import { useEffect, useRef } from 'react'

/**
 * 全站流动渐变背景
 * - 三层低饱和冷色光斑缓慢漂移 + 一条斜向流光，纯 transform 动画，不触发重绘
 * - 一枚平滑跟随指针的光斑，用 rAF 插值（lerp）产生惯性，避免生硬跟手
 * - 尊重「减少动态效果」与触屏设备：两者都跳过指针跟随
 */
export default function FlowBackground() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    let raf = 0
    let running = false
    let tx = window.innerWidth / 2
    let ty = window.innerHeight / 2
    let cx = tx
    let cy = ty

    const loop = () => {
      cx += (tx - cx) * 0.06
      cy += (ty - cy) * 0.06
      el.style.setProperty('--px', `${cx.toFixed(1)}px`)
      el.style.setProperty('--py', `${cy.toFixed(1)}px`)
      if (Math.abs(tx - cx) > 0.4 || Math.abs(ty - cy) > 0.4) {
        raf = requestAnimationFrame(loop)
      } else {
        running = false
      }
    }

    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      if (!el.classList.contains('is-ready')) el.classList.add('is-ready')
      if (!running) {
        running = true
        raf = requestAnimationFrame(loop)
      }
    }

    el.style.setProperty('--px', `${cx}px`)
    el.style.setProperty('--py', `${cy}px`)
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="flow" ref={ref} aria-hidden="true">
      <div className="flow__wash" />
      <div className="flow__blob flow__blob--a" />
      <div className="flow__blob flow__blob--b" />
      <div className="flow__blob flow__blob--c" />
      <div className="flow__pointer" />
      <div className="flow__grain" />
      <div className="flow__vignette" />
    </div>
  )
}
