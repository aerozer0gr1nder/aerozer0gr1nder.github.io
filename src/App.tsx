import { useEffect, useMemo, useRef, useState, type ReactNode, type ElementType } from 'react'
import { Terminal, Bot, Braces, Code2, Globe, Instagram, Check, type LucideIcon } from 'lucide-react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

const asset = (f: string) => ((import.meta as any).env.BASE_URL as string) + f

/* ---------- Reusable components ---------- */
type FadeProps = { children: ReactNode; delay?: number; duration?: number; x?: number; y?: number; className?: string; as?: ElementType }
function FadeIn({ children, delay = 0, duration = 0.7, x = 0, y = 30, className, as = 'div' }: FadeProps) {
  const Comp = useMemo(() => motion.create(as as 'div'), [as])
  return (
    <Comp className={className} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}>
      {children}
    </Comp>
  )
}

function Magnet({ children, padding = 100, strength = 2, activeTransition = 'transform 0.3s ease-out', inactiveTransition = 'transform 0.6s ease-in-out' }:
  { children: ReactNode; padding?: number; strength?: number; activeTransition?: string; inactiveTransition?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!ref.current) return
      const { left, top, width, height } = ref.current.getBoundingClientRect()
      const cx = left + width / 2, cy = top + height / 2
      const dx = Math.abs(cx - e.clientX), dy = Math.abs(cy - e.clientY)
      if (dx < width / 2 + padding && dy < height / 2 + padding) {
        setActive(true); setPos({ x: (e.clientX - cx) / strength, y: (e.clientY - cy) / strength })
      } else { setActive(false); setPos({ x: 0, y: 0 }) }
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [padding, strength])
  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      <div style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`, transition: active ? activeTransition : inactiveTransition, willChange: 'transform' }}>
        {children}
      </div>
    </div>
  )
}

function Char({ ch, progress, range }: { ch: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return (
    <span className="relative inline-block">
      <span className="invisible">{ch}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>{ch}</motion.span>
    </span>
  )
}
function AnimatedText({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] })
  const words = text.split(' '); const total = text.length; let idx = 0
  return (
    <p ref={ref} className={className} style={style}>
      {words.map((w, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {w.split('').map((c) => { const i = idx++; return <Char key={i} ch={c} progress={scrollYProgress} range={[i / total, (i + 1) / total]} /> })}
          {wi < words.length - 1 && (() => { idx++; return '\u00A0' })()}
        </span>
      ))}
    </p>
  )
}

const ContactButton = ({ href = '#contact' }: { href?: string }) => (
  <a href={href} className="inline-block rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base"
    style={{ background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
      boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset', outline: '2px solid white', outlineOffset: '-3px' }}>
    Contact Me
  </a>
)
const pill = 'inline-flex items-center gap-3 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA]/10 transition-colors'
const bigNum = { fontSize: 'clamp(3rem, 10vw, 140px)' }
const bigHead = { fontSize: 'clamp(3rem, 12vw, 160px)' }

const GithubLogo = ({ size = 24 }: { size?: number }) => (
  <img src={asset('github.gif')} alt="GitHub" className="rounded-full bg-[#D7E2EA] object-contain flex-shrink-0" style={{ width: size, height: size }} />
)
const DiscordLogo = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-label="Discord" className="flex-shrink-0">
    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
  </svg>
)
const GITHUB = 'https://github.com/aerozer0gr1nder'
const DISCORD = 'aerozer0grinder'
const INSTAGRAM = 'aerozer0gr1nder'

/* ---------- Hero ---------- */
const DEV = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/'
function TerminalCard() {
  return (
    <div className="rounded-3xl border border-[#D7E2EA]/25 p-5 sm:p-6 font-mono text-[#D7E2EA] shadow-[0_0_80px_rgba(118,33,176,0.35)]"
      style={{ background: 'linear-gradient(160deg, #1a0a24 0%, #0C0C0C 70%)' }}>
      <div className="flex items-center gap-2 mb-4">
        <span className="w-3 h-3 rounded-full bg-[#BE4C00]" /><span className="w-3 h-3 rounded-full bg-[#B600A8]" /><span className="w-3 h-3 rounded-full bg-[#7621B0]" />
        <span className="ml-auto text-xs opacity-50">grind.py</span>
      </div>
      <img src={DEV + 'python/python-original.svg'} alt="Python" className="w-14 sm:w-20 mb-4" />
      <p className="text-xs sm:text-sm leading-relaxed">
        <span className="text-[#B600A8]">~ $</span> python grind.py<br />
        &gt; automating the boring stuff...<br />
        &gt; selenium ✓ pandas ✓ tkinter ✓<br />
        &gt; status: <span className="text-[#BE4C00]">shipping at 3AM</span>
      </p>
    </div>
  )
}
function HeroSection() {
  return (
    <section className="relative h-screen flex flex-col" style={{ overflowX: 'clip' }}>
      <FadeIn delay={0} y={-20}>
        <nav className="flex justify-between px-6 md:px-10 pt-6 md:pt-8 text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem]">
          {[['About', 'about'], ['Stack', 'stack'], ['Projects', 'projects'], ['Contact', 'contact']].map(([l, id]) => (
            <a key={l} href={`#${id}`} className="hover:opacity-70 transition-opacity duration-200">{l}</a>
          ))}
        </nav>
      </FadeIn>
      <div className="flex-1 min-h-0 pt-[6vh] flex flex-col items-center justify-center gap-2 sm:gap-4">
        <div className="overflow-hidden w-full">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[7vw] sm:text-[7.2vw] md:text-[7.4vw] lg:text-[7.6vw]">
              AeroZer0Grinder
            </h1>
          </FadeIn>
        </div>
        <FadeIn delay={0.6} y={30} className="relative z-10">
          <Magnet padding={150} strength={3}>
            <img src={asset('character.png')} alt="AeroZer0Grinder character" className="h-[34vh] sm:h-[40vh] md:h-[44vh] w-auto" />
          </Magnet>
        </FadeIn>
      </div>
      <div className="mt-auto px-6 md:px-10 flex justify-between items-end pb-7 sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]" style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>
            a Python developer automating the boring stuff, one midnight project at a time
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20} className="relative z-20"><ContactButton /></FadeIn>
      </div>
    </section>
  )
}

/* ---------- Tech stack marquee ---------- */
type Tech = { name: string; kind: string; src?: string; Icon?: LucideIcon }
const ROW1: Tech[] = [
  { name: 'Python', kind: 'Language', src: asset('python.gif') },
  { name: 'Tkinter', kind: 'Python library', src: asset('tkinter.png') },
  { name: 'Selenium', kind: 'Python library', src: asset('selenium.png') },
  { name: 'Pandas', kind: 'Python library', src: DEV + 'pandas/pandas-original.svg' },
]
const ROW2: Tech[] = [
  { name: 'Pillow', kind: 'Python library', src: asset('pillow.png') },
  { name: 'Requests', kind: 'Python library', Icon: Globe },
  { name: 'C++', kind: 'Language', src: asset('cpp.gif') },
  { name: 'Markdown', kind: 'Language', src: DEV + 'markdown/markdown-original.svg' },
]
const TILE = 420, GAP = 12

function TechTile({ t }: { t: Tech }) {
  return (
    <div className="flex-shrink-0 rounded-2xl border border-[#D7E2EA]/15 flex flex-col items-center justify-center gap-3"
      style={{ width: TILE, height: 270, background: 'radial-gradient(circle at 50% 30%, #2a1038 0%, #121212 70%)' }}>
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} className="h-24 flex items-center">
        {t.src ? <img src={t.src} alt={t.name} loading="lazy" className="h-20 w-auto max-w-[240px] object-contain" /> : t.Icon && <t.Icon size={80} strokeWidth={1.25} className="text-[#BBCCD7]" />}
      </motion.div>
      <span className="hero-heading font-black uppercase text-4xl leading-none">{t.name}</span>
      <span className="text-[#D7E2EA]/60 font-light uppercase tracking-widest text-xs">{t.kind}</span>
    </div>
  )
}
function MarqueeSection() {
  const ref = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return
      const top = ref.current.getBoundingClientRect().top + window.scrollY
      setOffset((window.scrollY - top + window.innerHeight) * 0.3)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const Row = ({ items, dir }: { items: Tech[]; dir: 1 | -1 }) => (
    <div className="flex gap-3 w-max" style={{ marginLeft: -items.length * (TILE + GAP), transform: `translateX(${dir * (offset - 200)}px)`, willChange: 'transform' }}>
      {[...items, ...items, ...items].map((t, i) => <TechTile key={i} t={t} />)}
    </div>
  )
  return (
    <section id="stack" ref={ref} className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 flex flex-col gap-3" style={{ overflowX: 'clip' }}>
      <Row items={ROW1} dir={1} />
      <Row items={ROW2} dir={-1} />
    </section>
  )
}

/* ---------- About ---------- */
function Deco({ Icon, cls, delay, x }: { Icon: LucideIcon; cls: string; delay: number; x: number }) {
  return (
    <FadeIn delay={delay} x={x} y={0} duration={0.9} className={`absolute ${cls}`}>
      <div className="aspect-square rounded-[30%] flex items-center justify-center border border-[#D7E2EA]/20"
        style={{ background: 'linear-gradient(135deg, #18011F, #7621B0 60%, #BE4C00)', boxShadow: '0 0 60px rgba(118,33,176,0.4)' }}>
        <Icon className="w-1/2 h-1/2 text-white" strokeWidth={1.5} />
      </div>
    </FadeIn>
  )
}
function AboutSection() {
  return (
    <section id="about" className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 gap-16 sm:gap-20 md:gap-24">
      <Deco Icon={Terminal} delay={0.1} x={-80} cls="w-[90px] sm:w-[130px] md:w-[180px] top-[4%] left-[1%] sm:left-[2%] md:left-[4%]" />
      <Deco Icon={Bot} delay={0.25} x={-80} cls="w-[80px] sm:w-[110px] md:w-[150px] bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]" />
      <Deco Icon={Code2} delay={0.15} x={80} cls="w-[90px] sm:w-[130px] md:w-[180px] top-[4%] right-[1%] sm:right-[2%] md:right-[4%]" />
      <Deco Icon={Braces} delay={0.3} x={80} cls="w-[90px] sm:w-[120px] md:w-[160px] bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]" />
      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center" style={bigHead}>About me</h2>
        </FadeIn>
        <AnimatedText
          text="I'm AeroZer0Grinder, a student at DPS Patna, Python programmer, mid-core gamer, and PC building enthusiast. With 2 years of coding experience, I enjoy developing practical, community-driven solutions inspired by everyday problems and ideas from friends. I'm passionate about technology, innovation, and continuously expanding my technical expertise."
          className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]" style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }} />
      </div>
      <div className="relative z-10"><ContactButton /></div>
    </section>
  )
}

/* ---------- What I build ---------- */
const SERVICES = [
  ['Automation Scripts', 'Python scripts that take over repetitive tasks so you never have to click through the same steps twice.'],
  ['Web Automation', 'Selenium-driven bots that log in, navigate, fill in forms and collect results reliably.'],
  ['Desktop Apps', 'Friendly tkinter interfaces that wrap scripts into tools anyone can run.'],
  ['Data Wrangling', 'Cleaning, reshaping and analysing data with pandas, fed by requests-powered pipelines.'],
  ['C++ & Docs', 'Performance-minded C++ practice and clean Markdown documentation for every project.'],
]
function ServicesSection() {
  return (
    <section id="build" className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <h2 className="text-[#0C0C0C] font-black uppercase text-center mb-16 sm:mb-20 md:mb-28" style={bigHead}>What I build</h2>
      <div className="max-w-5xl mx-auto">
        {SERVICES.map(([name, desc], i) => (
          <FadeIn key={name} delay={i * 0.1}>
            <div className="flex items-start gap-5 sm:gap-8 md:gap-12 py-8 sm:py-10 md:py-12 text-[#0C0C0C]" style={{ borderTop: i === 0 ? 'none' : '1px solid rgba(12, 12, 12, 0.15)' }}>
              <span className="font-black leading-none" style={bigNum}>{String(i + 1).padStart(2, '0')}</span>
              <div className="flex flex-col gap-3">
                <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>{name}</h3>
                <p className="font-light leading-relaxed max-w-2xl opacity-60" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}>{desc}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

/* ---------- Projects (edit descriptions/tags here) ---------- */
const PROJECTS = [
  { name: 'AcadAlly Automizer', cat: 'Executable', url: GITHUB + '/AcadAlly-Automizer', logo: asset('acadally.png'),
    tags: ['Python', 'Selenium', 'Quiz Automation'],
    desc: 'An automation bot coded in Python to complete all the quizzes on AcadAlly. Made specially at the request of DPS Patna students.' },
  { name: 'LogIQids Automator', cat: 'Browser Extension', url: GITHUB + '/logiqids-automator', logo: asset('logiqids.png'),
    tags: ['JavaScript', 'Browser (Chromium)', 'LogIQids Solver'],
    desc: 'A browser extension developed to automatically solve all the thinksheets of the LogIQids Logical Reasoning software.' },
]
const R = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]'
const panel = 'border border-[#D7E2EA]/20 p-5 sm:p-7 text-[#D7E2EA] '
const panelBg = { background: 'linear-gradient(160deg, #1a0a24 0%, #101010 80%)' }

function ProjectCard({ p, index, total, progress }: { p: typeof PROJECTS[0]; index: number; total: number; progress: MotionValue<number> }) {
  const targetScale = 1 - (total - 1 - index) * 0.03
  const scale = useTransform(progress, [index / total, 1], [1, targetScale])
  return (
    <div className="h-[85vh]">
      <motion.div
        className={`sticky [--st:6rem] md:[--st:8rem] ${R} border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-6`}
        style={{ scale, top: `calc(var(--st) + ${index * 28}px)`, transformOrigin: 'top center' }}>
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4 sm:gap-8">
            <span className="hero-heading font-black leading-none" style={bigNum}>{String(index + 1).padStart(2, '0')}</span>
            <div className="flex flex-col text-[#D7E2EA]">
              <span className="font-light uppercase tracking-wide opacity-60 text-xs sm:text-base">{p.cat}</span>
              <span className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>{p.name}</span>
            </div>
          </div>
          <a href={p.url} target="_blank" rel="noreferrer" className={pill}><GithubLogo size={24} />View on GitHub</a>
        </div>
        <div className="flex gap-3 sm:gap-4">
          <div className="flex flex-col gap-3 sm:gap-4" style={{ width: '40%' }}>
            <div className={`${panel}${R} flex flex-wrap content-center gap-2`} style={{ ...panelBg, height: 'clamp(130px, 16vw, 230px)' }}>
              {p.tags.map((t) => <span key={t} className="rounded-full border border-[#D7E2EA]/40 px-3 py-1 text-[10px] sm:text-sm uppercase tracking-wider">{t}</span>)}
            </div>
            <div className={`${panel}${R} flex items-center`} style={{ ...panelBg, height: 'clamp(160px, 22vw, 340px)' }}>
              <p className="font-light leading-relaxed text-xs sm:text-base md:text-xl">{p.desc}</p>
            </div>
          </div>
          <a href={p.url} target="_blank" rel="noreferrer" style={{ width: '60%', ...panelBg }}
            className={`${R} border border-[#D7E2EA]/20 flex flex-col items-center justify-center gap-4 sm:gap-6 p-4 text-center hover:brightness-110 transition`}>
            <img src={p.logo} alt={p.name} loading="lazy" className="rounded-3xl object-contain max-w-[70%]" style={{ maxHeight: 'clamp(110px, 20vw, 300px)' }} />
            <span className="flex items-center gap-2 text-[#D7E2EA]/80 font-light text-xs sm:text-base"><GithubLogo size={20} />github.com/aerozer0gr1nder</span>
          </a>
        </div>
      </motion.div>
    </div>
  )
}
function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section id="projects" className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28" style={bigHead}>Projects</h2>
      <div ref={ref} className="max-w-7xl mx-auto">
        {PROJECTS.map((p, i) => <ProjectCard key={p.name} p={p} index={i} total={PROJECTS.length} progress={scrollYProgress} />)}
      </div>
    </section>
  )
}

/* ---------- Contact ---------- */
function ContactSection() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(DISCORD); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* ignore */ }
  }
  return (
    <section id="contact" className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 flex flex-col items-center gap-12 sm:gap-16">
      <FadeIn><h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center" style={bigHead}>Contact</h2></FadeIn>
      <FadeIn delay={0.1} className="w-[280px] sm:w-[360px]">
        <Magnet padding={150} strength={3}><TerminalCard /></Magnet>
      </FadeIn>
      <FadeIn delay={0.15} className="flex flex-col sm:flex-row flex-wrap justify-center gap-5 items-center">
        <button onClick={copy} className={pill}>{copied ? <Check size={24} /> : <DiscordLogo size={24} />}<span className={copied ? '' : 'normal-case'}>{copied ? 'Copied!' : DISCORD}</span></button>
        <a href={GITHUB} target="_blank" rel="noreferrer" className={pill}><GithubLogo size={24} />
          <span className="normal-case">aerozer0gr1nder</span>
        </a>
        <a href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noreferrer" className={pill}><Instagram size={24} /><span className="normal-case">{INSTAGRAM}</span></a>
      </FadeIn>
      <p className="text-[#D7E2EA]/50 font-light text-sm uppercase tracking-widest">© AeroZer0Grinder</p>
    </section>
  )
}

export default function App() {
  return (
    <main style={{ background: '#0C0C0C', overflowX: 'clip' }}>
      <HeroSection /><MarqueeSection /><AboutSection /><ServicesSection /><ProjectsSection /><ContactSection />
    </main>
  )
}
