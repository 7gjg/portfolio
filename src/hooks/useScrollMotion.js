import { useEffect } from 'react'

/**
 * 滚动驱动的 Hero 视差（Apple 式的连续滚动响应，而非一次性入场）
 * 把进度 --p 写在 #home 元素上而不是 :root，把样式重算限制在首屏子树内。
 * 进度 = scrollY / 视口高度，钳制在 0–1。
 */
export function useScrollMotion() {
  useEffect(() => {
    const hero = document.getElementById('home')
    if (!hero) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let queued = false
    const update = () => {
      queued = false
      const h = window.innerHeight || 1
      const p = Math.min(1, Math.max(0, window.scrollY / h))
      hero.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => {
      if (queued) return
      queued = true
      raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
}

/**
 * 卡片光标高光 + 内部层次位移
 * 给 [data-glare] 元素写入 --mx/--my（指针在卡内的百分比）与 --dx/--dy（-1~1）。
 * 用 CSS 变量驱动，避免每次移动都触发 React 重渲染。
 */
export function useGlare() {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cleanups = []
    document.querySelectorAll('[data-glare]').forEach((el) => {
      const onMove = (e) => {
        const r = el.getBoundingClientRect()
        if (!r.width || !r.height) return
        const nx = (e.clientX - r.left) / r.width
        const ny = (e.clientY - r.top) / r.height
        el.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`)
        el.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`)
        el.style.setProperty('--dx', (nx * 2 - 1).toFixed(3))
        el.style.setProperty('--dy', (ny * 2 - 1).toFixed(3))
      }
      const onLeave = () => {
        el.style.setProperty('--mx', '50%')
        el.style.setProperty('--my', '0%')
        el.style.setProperty('--dx', '0')
        el.style.setProperty('--dy', '0')
      }
      el.addEventListener('pointermove', onMove, { passive: true })
      el.addEventListener('pointerleave', onLeave)
      cleanups.push(() => {
        el.removeEventListener('pointermove', onMove)
        el.removeEventListener('pointerleave', onLeave)
      })
    })
    return () => cleanups.forEach((fn) => fn())
  }, [])
}
