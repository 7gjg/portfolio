/**
 * ─────────────────────────────────────────────────────────────
 *  站点内容数据层
 *  所有文案 / 数据均来自《王元恩后期剪辑简历.pdf》，集中在此文件，
 *  后续替换真实信息只需改这里，无需改动组件。
 *
 *  注意：部分作品封面使用「同类型作品的视频截帧」作为视觉示意，
 *  待你提供对应项目成片截图后，替换 public/media/works/ 下同名图片即可。
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: '王元恩',
  nameEn: 'WANG YUANEN',
  initials: 'WYE',
  title: '后期剪辑 / AI 视频生成 / 视频剪辑',
  titleEn: 'POST-PRODUCTION EDITOR / AI FILMMAKER',
  city: '深圳',
  cityEn: 'SHENZHEN, CN',
  intent: '剪辑师',
  birth: '2007.01',
  email: '3170714784@qq.com',
  phone: '133 8041 2842',
  phoneHref: 'tel:13380412842',
  availability: '可接新项目 · 深圳',
  intro:
    '性格开朗外向，抗压能力强，思维活跃。平时爱刷片拆解视听拉片，网感好、审美在线。具备宣传片、TVC 及短视频实操经验，熟练运用 PR / AE / 达芬奇及 AI 视频工具流；做事细致有条理，注重素材归档与工程规范，方便团队无缝交接。',
  introShort:
    '后期剪辑与 AI 影像创作者。关注叙事节奏、画面质感与工程规范，把素材变成能被看完的作品。',
}

/* 顶部导航 —— 编号是视觉系统的一部分 */
export const navItems = [
  { id: 'home', index: '00', label: '首页', en: 'INDEX' },
  { id: 'about', index: '01', label: '关于', en: 'ABOUT' },
  { id: 'works', index: '02', label: '作品', en: 'WORK' },
  { id: 'strengths', index: '03', label: '优势', en: 'SKILLS' },
  { id: 'contact', index: '04', label: '联系', en: 'CONTACT' },
]

/* 个人经历里的数据指标 —— 数值均取自简历原文 */
export const stats = [
  { value: '03', unit: '', label: '代表商业项目', en: 'FEATURED WORKS' },
  { value: '60', unit: '%', label: 'AI 全流程缩短周期', en: 'PIPELINE SAVING' },
  { value: '02', unit: ' 版', label: '修改即客户一次定稿', en: 'CLIENT APPROVAL' },
  { value: '06', unit: '+', label: '主力工具链', en: 'TOOLCHAIN' },
]

/* 关于页 —— 参考图排版所需文案（信息仍全部来自简历） */
export const about = {
  kicker: 'ABOUT ME',
  helloName: 'YuanEn',
  intro:
    '后期剪辑与 AI 影像创作者。习惯先拆解叙事结构，再决定每一帧的去留；用剪辑节奏与 AI 工作流，把素材变成能被看完的片子。',
  meta: [
    { label: 'FOCUS ON', value: '后期剪辑 / AI 影像' },
    { label: 'BASED IN', value: `${profile.city} · ${profile.cityEn}` },
    { label: 'E-MAIL', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'PHONE', value: profile.phone, href: profile.phoneHref },
  ],
  numbers: [
    { value: '03', label: '代表商业项目', en: 'FEATURED WORKS' },
    { value: '60%', label: 'AI 全流程缩短周期', en: 'PIPELINE SAVING' },
    { value: '06+', label: '主力工具链', en: 'TOOLCHAIN' },
  ],
  availableLabel: 'NOW AVAILABLE FOR',
  tags: ['宣传片 / 品牌片', 'TVC 广告', 'AI 影像全流程', '短视频后期'],
  sideNote: '进行中的项目',
  expLabel: 'CURRENT FOCUS',
  expTitle: '工作经历',
}

/* 经历时间线 */
export const timeline = [
  {
    period: '2026.06 — 2026.12',
    org: '王氏教育',
    role: '影视后期',
    desc: '叙事结构与节奏把控 · 多机位 / 长访谈精剪 · DaVinci 调色与套底 / 后期合成',
    tag: '在职 / 影视后期',
    current: true,
  },
  {
    period: '2025.12 — 2026.05',
    org: '深圳市康帕斯文化传播有限公司',
    role: '剪辑师助理',
    desc: '商业化短视频后期剪辑 · 素材筛选与混剪 · 音频处理 / 调色 / 压缩 · 素材归档与复用',
    tag: '商业化短视频 / 后期',
    current: false,
  },
]

/* 时间线第三列 —— 参考图里渐隐的一列；只写「持续更新」，不虚构经历 */
export const timelineExtra = {
  period: 'ONGOING',
  org: '作品与经历持续更新',
  role: 'OPEN TO WORK',
  desc: '接受宣传片、TVC、短视频与 AI 影像全流程合作，新项目会陆续补进这里。',
  tag: '可接受新项目',
  faded: true,
}

/* 精选项目 */
export const works = [
  {
    id: '01',
    title: '《五粮液》企业宣传片',
    titleEn: 'WULIANGYE / BRAND FILM',
    category: '企业宣传片',
    role: '剪辑 / 合成',
    year: '2026',
    desc: '完成多机位精剪与包装合成，把控大气品牌调性，仅 2 版修改即获客户一次定稿。',
    tags: ['多机位精剪', '包装合成', '品牌调性'],
    image: 'media/works/work-01.jpg',
    size: 'wide',
  },
  {
    id: '02',
    title: '龙井茶叶 AI 宣传广告',
    titleEn: 'LONGJING TEA / AI COMMERCIAL',
    category: 'AI 影像 / 广告',
    role: '全流程',
    year: '2026',
    desc: '独立打通脚本分镜、AI 视效生成、配乐到成片包装全链路，缩短约 60% 传统制作周期。',
    tags: ['AI 视效', '脚本分镜', '全链路'],
    image: 'media/works/work-02.jpg',
    size: 'standard',
  },
  {
    id: '03',
    title: '《燕麦奶》TVC 广告',
    titleEn: 'OAT MILK / TVC',
    category: 'TVC 广告',
    role: '剪辑调色 / 拍摄',
    year: '2026',
    desc: '统筹前期实拍与后期剪辑调色，精准踩点突出产品卖点，投放后前 3 秒完播率明显提升。',
    tags: ['实拍统筹', '踩点剪辑', '调色'],
    image: 'media/works/work-03.jpg',
    size: 'standard',
  },
  {
    id: '04',
    title: '影像实验 · 调色与合成',
    titleEn: 'COLOR & COMPOSITING STUDIES',
    category: '调色 / 影像实验',
    role: 'DaVinci / AE',
    year: '2025 — 2026',
    desc: '多机位素材套底、一级校色与风格化调色，统一叙事色调；AE 动效与跟踪合成练习。',
    tags: ['DaVinci Resolve', 'AE 合成', '风格化'],
    image: 'media/works/work-04.jpg',
    size: 'wide',
  },
]

/* ─────────────────────────────────────────────────────────────
   作品页 V2：按「作品类别」标注，点击某类弹出该类视频 Reel
   - 分类与片名全部来自桌面「作品」目录的真实文件
   - 预览视频/封面由 slug 推导：
     /media/videos/<slug>.mp4 与 /media/covers/<slug>.jpg
   ───────────────────────────────────────────────────────────── */
export const workCategories = [
  {
    id: 'ai', index: '01',
    name: 'AI 影像', en: 'AI VIDEO / AIGC',
    desc: '脚本分镜 → AI 视效生成 → 配乐 → 成片包装，独立跑通全链路。',
    span: 'wide',
    items: [
      { slug: 'ai-iceballad', title: '冰·钟·谣' },
      { slug: 'ai-denoise', title: '《降噪》' },
      { slug: 'ai-tea', title: '茶叶 TV' },
      { slug: 'ai-car', title: '车辆 TV' },
      { slug: 'ai-actioncam', title: '运动相机 TV' },
      { slug: 'ai-motion', title: '动' },
    ],
  },
  {
    id: 'tvc', index: '02',
    name: '宣传片 · TVC', en: 'BRAND FILM / TVC',
    desc: '品牌宣传片与 TVC 广告，多机位精剪、包装合成与品牌调性把控。',
    span: 'wide',
    items: [
      { slug: 'tvc-wuliangye', title: '五粮液' },
      { slug: 'tvc-langjiu', title: '郎酒' },
      { slug: 'tvc-laotianqiao', title: '老天桥' },
      { slug: 'tvc-tieli', title: '铁犁' },
      { slug: 'tvc-finalcut', title: '成片' },
    ],
  },
  {
    id: 'short', index: '03',
    name: '短视频', en: 'SHORT-FORM CONTENT',
    desc: '竖屏内容：变装、带货、拆箱、探店、口播，节奏踩点与网感剪辑。',
    span: 'third',
    items: [
      { slug: 'short-makeover', title: '变装' },
      { slug: 'short-sales', title: '带货' },
      { slug: 'short-unbox', title: '拆箱' },
      { slug: 'short-store', title: '探店' },
      { slug: 'short-talk', title: '口播' },
    ],
  },
  {
    id: 'ae', index: '04',
    name: 'AE 动效', en: 'MOTION / MG',
    desc: 'MG 科普动画、产品动效与跟踪合成，补充叙事之外的视觉信息。',
    span: 'third',
    items: [
      { slug: 'ae-mg', title: '科普 MG 动画' },
      { slug: 'ae-motion', title: '动效' },
      { slug: 'ae-track', title: '跟踪' },
      { slug: 'ae-apple', title: '苹果动效' },
    ],
  },
  {
    id: 'color', index: '05',
    name: '达芬奇调色', en: 'COLOR GRADING',
    desc: '套底、一级校色与风格化调色，统一整支片子的画面质感。',
    span: 'third',
    items: [
      { slug: 'color-grade', title: '调色' },
    ],
  },
]

/* 个人优势 */
export const strengths = [
  {
    id: '01',
    title: '叙事与节奏',
    en: 'STORY & RHYTHM',
    desc: '叙事结构拆解、多机位 / 长访谈精剪、踩点剪辑。知道哪一帧该留、哪一帧该剪掉。',
    points: ['叙事结构把控', '多机位精剪', '节奏与踩点'],
    span: 'tall',
  },
  {
    id: '02',
    title: 'AI 视频全流程',
    en: 'AI VIDEO PIPELINE',
    desc: '脚本分镜 → AI 视效生成 → 配乐 → 成片包装，独立跑通全链路，把传统制作周期压缩约 60%。',
    points: ['AI 视效生成', '分镜与配乐', '成片包装'],
    span: 'normal',
  },
  {
    id: '03',
    title: '调色与包装合成',
    en: 'COLOR & COMPOSITE',
    desc: 'DaVinci 套底与风格化调色、AE 动效与跟踪合成，统一画面质感，让素材看起来像同一部片。',
    points: ['DaVinci 套底', '风格化调色', 'AE 合成'],
    span: 'normal',
  },
  {
    id: '04',
    title: '工程规范与协作',
    en: 'WORKFLOW & TEAMWORK',
    desc: '素材归档、工程命名与版本管理清晰，方便团队无缝交接；沟通直接，抗压，交付稳定。',
    points: ['素材归档', '工程规范', '团队协作'],
    span: 'tall',
  },
]

/* 工具链 —— 每项带图标 key，图标为内联 SVG（见 Strengths.jsx 的 TOOL_ICONS 映射） */
export const tools = [
  { key: 'pr', name: 'Premiere Pro' },
  { key: 'resolve', name: 'DaVinci Resolve' },
  { key: 'ae', name: 'After Effects' },
  { key: 'jianying', name: '剪映' },
  { key: 'ai', name: 'AI 视频工具流' },
  { key: 'ps', name: 'Photoshop' },
  { key: 'il', name: 'Illustrator' },
]

/* 联系页 —— 与首页「把素材，剪成叙事。」首尾呼应 */
export const contact = {
  topLabel: '04 / 联系',
  eyebrow: '一起做点值得看的',
  headline: '把想法，剪成',
  headlineAccent: '作品',
  headlineEn: '项目咨询 · 试剪 · 长期合作',
  note: '宣传片、TVC、短视频，或想试试 AI 影像全流程——从脚本分镜、节奏精剪到调色合成、成片交付，整条后期链路我可以独立跑完。带上素材，或一句话的想法，就够开始。',
  ctaMail: '把想法发我',
  ctaPhone: '直接通话',
  footerNote: '© 2026 王元恩 · 深圳 · 后期剪辑 / AI 影像',
  backToTop: '回到顶部 ↑',
}
