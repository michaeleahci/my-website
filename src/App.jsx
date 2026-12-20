import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, MapPin, Plus } from 'lucide-react'
import { experience, profile, projects } from './content'
import { Heading, Kicker } from './common'
import { Header, Hero, ShanghaiTime } from './Hero'
import Projects from './Projects'

function About() {
  const [open, setOpen] = useState(0)
  const roles = experience.length
  return (
    <section id="experience" className="section container about" aria-label="个人经历">
      <Heading label="Experience">个人经历</Heading>
      <div className="grid bio">
        <figure>
          <img loading="lazy" width="820" height="1025" src="./images/avatar.webp" alt="蓝光中的背影，个人形象概念图" />
          <figcaption className="mono"><MapPin size={15} />Shanghai, China</figcaption>
        </figure>
        <div className="intro">
          <h3>{profile.name} <span>{profile.displayName}</span></h3>
          <p>{profile.bio}</p>
          <ul className="credentials">
            <li>{profile.education}</li>
            <li>{profile.certificate}</li>
          </ul>
          <a className="email-link" href={'mailto:' + profile.email}><Mail size={18} />{profile.email}<ArrowUpRight size={17} /></a>
          <dl className="stats">
            <div><dt>工作起点</dt><dd>2019</dd></div>
            <div><dt>任职企业</dt><dd>{String(roles).padStart(2, '0')}</dd></div>
            <div><dt>项目案例</dt><dd>{String(projects.length).padStart(2, '0')}</dd></div>
          </dl>
        </div>
      </div>
      <div className="timeline">
        {experience.map((item, idx) => (
          <article key={item.english} className={idx === open ? 'expanded' : ''}>
            <h3>
              <button type="button" className="grid timeline-row" onClick={() => setOpen(open === idx ? null : idx)}
                aria-expanded={open === idx} aria-controls={'role-' + idx}>
                <span className="mono date">{item.period}</span>
                <span className="company">{item.company}<span className="mono">{item.english}</span></span>
                <span className="job">{item.role}</span>
                <Plus strokeWidth={1.5} />
              </button>
            </h3>
            <div className="grid" id={'role-' + idx} hidden={open !== idx}>
              <p>{item.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function CopyEmail() {
  const [state, setState] = useState('idle')
  const timer = useRef(null)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setState('copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(document.getElementById('address'))
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      setState('manual')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 2600)
  }
  return (
    <button type="button" className="copy" aria-label="复制邮箱" title="复制邮箱" onClick={copy}>
      {state === 'copied' ? <Check size={17} /> : <Copy size={17} />}
      <span role="status">{state === 'copied' ? '已复制' : state === 'manual' ? '已选中，请手动复制' : ''}</span>
    </button>
  )
}

function Contact() {
  return (
    <footer id="contact">
      <div className="container contact-inner">
        <div className="contact-main">
          <Kicker>Contact</Kicker>
          <h2><a href={'mailto:' + profile.email}>联系我<span className="period">.</span><ArrowUpRight strokeWidth={1.25} /></a></h2>
          <p>有项目想合作，或想聊聊技术？欢迎给我写信。</p>
          <div className="grid contact-columns">
            <div>
              <h3 className="mono">Email</h3>
              <div className="contact-data">
                <a id="address" href={'mailto:' + profile.email}>{profile.email}</a>
                <CopyEmail />
              </div>
            </div>
            <div>
              <h3 className="mono">Social</h3>
              <a href={profile.github} className="contact-data" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={20} /></a>
            </div>
            <div>
              <h3 className="mono">Location</h3>
              <div className="contact-data">中国 · 上海 <ShanghaiTime /></div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <a className="logo" href="#home" aria-label="Michael Wang 首页"><img src="./mark.svg" width="66" height="34" alt="" /></a>
          <small className="mono">© {new Date().getFullYear()} {profile.displayName}</small>
          <a href="#home" className="to-top">返回顶部 <ArrowUp size={18} /></a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
      </main>
      <Contact />
    </>
  )
}
