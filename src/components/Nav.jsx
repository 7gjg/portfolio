import { useEffect, useState } from 'react'
import { navItems, profile } from '../data/content'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    navItems.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav__inner">
        <a className="nav__brand" href="#home" aria-label="回到首页">
          <span className="nav__pill">
            <span className="nav__pill-icon" aria-hidden="true">✦</span>
            {profile.name}
          </span>
        </a>

        <nav className="nav__links" aria-label="主导航">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav__link ${active === item.id ? 'is-active' : ''}`}
            >
              <span className="nav__idx">{item.index}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <a className="btn btn--outline nav__cta" href="#contact" data-magnetic>
          联系我 <span className="btn__arrow">↗</span>
        </a>
      </div>
    </header>
  )
}
