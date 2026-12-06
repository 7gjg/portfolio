import { strengths, tools } from '../data/content'
import SectionHead from '../components/SectionHead'

/* 软件图标 —— 品牌色块 + 简称。
   官方彩色 logo 因商标/网络限制无法内嵌，改用各软件官方品牌色底
   + 白色简称/首字母，还原品牌辨识度。品牌色取自官方 VI。 */
const TOOL_ICONS = {
  pr:  { label: 'Pr',   color: '#9999FF', text: '#1a1a2e' },
  resolve: { label: 'DR', color: '#233A51', text: '#fff' },
  ae:  { label: 'Ae',   color: '#1F0740', text: '#9999FF' },
  jianying: { label: '剪', color: '#111111', text: '#fff' },
  ai:  { label: 'AI',   color: '#c9f26a', text: '#0c1014' },
  ps:  { label: 'Ps',   color: '#31A8FF', text: '#001E36' },
  il:  { label: 'Ai',   color: '#FF9A00', text: '#330000' },
}

export default function Strengths() {
  return (
    <section id="strengths" className="section strengths">
      <div className="shell">
        <SectionHead
          index="03"
          en="CAPABILITIES"
          zh="个人优势"
          note="从叙事判断到工程规范，覆盖后期全流程。"
        />

        <div className="strengths__grid">
          {strengths.map((item, i) => (
            <article
              className={`cap cap--${item.span}`}
              key={item.id}
              data-reveal
              data-delay={i % 4}
              data-glare
            >
              <div className="cap__top mono">
                <span>{item.id}</span>
                <span>{item.en}</span>
              </div>
              <div className="cap__body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
              <ul className="cap__points">
                {item.points.map((p) => (
                  <li key={p}><span className="cap__bullet" />{p}</li>
                ))}
              </ul>
              <span className="cap__line" />
            </article>
          ))}
        </div>

        <div className="toolchain" data-reveal>
          <div className="toolchain__label mono">
            <span>TOOLCHAIN</span>
            <span>07 TOOLS</span>
          </div>
          <div className="toolchain__list">
            {tools.map((tool, i) => {
              const icon = TOOL_ICONS[tool.key]
              return (
                <span className="toolchain__item" key={tool.name}>
                  <i className="mono">{String(i + 1).padStart(2, '0')}</i>
                  <span
                    className="toolchain__icon toolchain__icon--brand"
                    style={{ background: `linear-gradient(155deg, ${icon.color}, ${icon.color})`, color: icon.text }}
                  >
                    {icon.label}
                  </span>
                  <span className="toolchain__name">{tool.name}</span>
                </span>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
