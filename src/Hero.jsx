import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Globe2, Menu, Pause, Play, X } from 'lucide-react'
import { profile } from './content'
import { GitHubIcon, Kicker } from './common'

const links = [
  ['home', '首页'],
  ['experience', '个人经历'],
  ['projects', '精选项目'],
]

export function Header() {
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    if (menu) document.querySelector('#main-nav a')?.focus({ preventScroll: true })
  }, [menu])

  useEffect(() => {
    const sections = [...links.map(([id]) => id), 'contact'].map(id => document.getElementById(id))
    function onScroll() {
      setScrolled(window.scrollY > 30)
      const current = sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * 0.35)
      setActive(current.at(-1)?.id || 'home')
    }
    function onResize() {
      if (window.innerWidth > 760) setMenu(false)
      onScroll()
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  function closeMenu() { setMenu(false) }
  function onEscape(event) {
    if (menu && event.key === 'Escape') {
      closeMenu()
      toggle.current.focus()
    }
  }
  return (
    <header className={`header ${scrolled ? 'scrolled' : ''} ${menu ? 'open' : ''}`} onKeyDown={onEscape}
      onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenu() }}>
      <div className="container header-inner">
        <a className="logo" href="#home" aria-label="Michael Wang 首页" onClick={closeMenu}>
          <img src="./mark.svg" width="66" height="34" alt="" />
        </a>
        <nav id="main-nav" className="nav" aria-label="主导航">
          {links.map(([id, label]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" onClick={closeMenu} className="contact-link">联系我们 <ArrowUpRight size={18} /></a>
        <button ref={toggle} type="button" className="menu-toggle" aria-controls="main-nav" aria-expanded={menu}
          aria-label={menu ? '关闭导航' : '打开导航'} onClick={() => setMenu(!menu)}>
          {menu ? <X /> : <Menu />}
        </button>
      </div>
      {menu && <div className="menu-shade" onClick={closeMenu} />}
    </header>
  )
}

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', second: '2-digit',
})

export function ShanghaiTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])
  return <time dateTime={now.toISOString()} aria-label="上海当地时间">{formatter.format(now)}</time>
}

export function Hero() {
  const video = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [allowMotion, setAllowMotion] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const player = video.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setAllowMotion(!reduced.matches)
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && allowMotion) {
        player.play().catch(() => setPlaying(false))
      } else {
        player.pause()
      }
    })
    observer.observe(player)
    reduced.addEventListener('change', updatePreference)
    return () => {
      observer.disconnect()
      reduced.removeEventListener('change', updatePreference)
    }
  }, [allowMotion])

  function switchPlayback() {
    if (playing) {
      setAllowMotion(false)
      video.current.pause()
    } else {
      setAllowMotion(true)
      video.current.play().catch(() => setPlaying(false))
    }
  }
  return (
    <section id="home" className="hero" aria-labelledby="intro-title">
      <div className="hero-scene" aria-hidden="true">
        <video ref={video} src="./video/orbit.mp4" poster="./images/horizon.webp" loop muted playsInline
          preload={allowMotion ? 'auto' : 'none'} onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onError={() => setFailed(true)} hidden={failed} />
      </div>
      <div className="container hero-inner">
        <div className="grid hero-main">
          <div className="hero-copy">
            <Kicker>Software Engineer</Kicker>
            <h1 id="intro-title">{profile.displayName}<span className="period">.</span></h1>
            <p className="role">软件工程师<span className="role-divider">/</span>系统架构师</p>
            <p className="specialty">专注于工业系统集成、全栈开发与 AI 应用。</p>
            <div className="hero-actions">
              <a href="#projects" className="button primary">探索项目 <ArrowDownRight size={19} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="button secondary">
                <GitHubIcon /> GitHub <ArrowUpRight className="external-arrow" size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="hero-bottom mono">
          <a href="#experience" className="scroll-link"><ArrowDown size={20} strokeWidth={1.45} /> Scroll Down</a>
          <div className="location">
            <Globe2 size={16} strokeWidth={1.5} />Shanghai, CN <span className="separator" /><ShanghaiTime />
          </div>
          {!failed && <button type="button" className="circle playback" aria-label={playing ? '暂停背景视频' : '播放背景视频'}
            onClick={switchPlayback}>
            {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
          </button>}
        </div>
      </div>
    </section>
  )
}
