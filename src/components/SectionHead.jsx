/** 统一的章节标头：编号 / 英文 / 中文 / 一句话注脚 */
export default function SectionHead({ index, en, zh, note }) {
  return (
    <div className="section-head" data-reveal>
      <div className="section-head__id">
        <span className="section-head__dot" />
        <span className="mono">{index}</span>
      </div>
      <div className="section-head__titles">
        <span className="section-head__en mono">{en}</span>
        <h2 className="section-head__zh">{zh}</h2>
      </div>
      {note && <p className="section-head__note">{note}</p>}
      <span className="section-head__rule" />
    </div>
  )
}
