import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from 'lucide-react'
import { profile, projects } from './content'
import { GitHubIcon, Heading, Kicker } from './common'

const featured = projects.filter(item => item.featured)
const number = n => String(n).padStart(2, '0')
const imageOf = item => './images/' + item.id + '.webp'

function Stack({ project }) {
  return (
    <ul className="stack" aria-label="相关技术">
      {project.stack.map(item => <li key={item}>{item}</li>)}
    </ul>
  )
}

function Showcase({ showDetails }) {
  const [current, setCurrent] = useState(0)
  const project = featured[current]
  function advance(step) {
    setCurrent((current + step + featured.length) % featured.length)
  }
  const controls = (
    <div className="controls">
      <span className="counter mono">{number(current + 1)} <span>/ {number(featured.length)}</span></span>
      <button type="button" className="circle" aria-label="上一个项目" onClick={() => advance(-1)}><ArrowLeft /></button>
      <button type="button" className="circle" aria-label="下一个项目" onClick={() => advance(1)}><ArrowRight /></button>
    </div>
  )

  return (
    <section id="projects" className="section container" aria-label="精选项目">
      <Heading label="Selected Projects" actions={controls}>精选项目</Heading>
      <div className="feature">
        <img key={project.id} className="feature-photo" src={imageOf(project)} loading="lazy" alt={project.alt} />
        <div className="feature-copy" aria-live="polite">
          <span className="mono date">{project.period}</span>
          <h3>{project.title}</h3>
          <p>{project.feature}</p>
          <Stack project={project} />
          <button type="button" className="button secondary" onClick={() => showDetails(project)}>
            项目详情 <Plus size={18} />
          </button>
        </div>
        <div className="thumbs">
          {featured.map((item, idx) => (
            <button type="button" key={item.id} aria-label={'查看 ' + item.title} aria-pressed={idx === current}
              onClick={() => setCurrent(idx)}>
              <img src={imageOf(item)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectDetail({ project, onDismiss }) {
  const dialog = useRef(null)
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog ref={dialog} aria-labelledby="project-heading" onCancel={onDismiss}
      onClick={event => { if (event.target === dialog.current) onDismiss() }}>
      <div className="dialog-inner">
        <button type="button" className="circle close-dialog" onClick={onDismiss} aria-label="关闭详情"><X /></button>
        <div className="detail-photo">
          <img src={imageOf(project)} alt={project.alt} />
          <span>项目概念图</span>
        </div>
        <div className="detail-content">
          <Kicker>{project.english}</Kicker>
          <h3 id="project-heading">{project.name}</h3>
          <span className="mono date">{project.period}</span>
          <p>{project.description}</p>
          <Stack project={project} />
        </div>
      </div>
    </dialog>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  return (
    <>
      <Showcase showDetails={setSelected} />
      <section className="section container strengths" aria-label="个人优势">
        <Heading label="Expertise">个人优势</Heading>
        <div className="grid cards">
          {projects.map(item => (
            <article key={item.id} className="card">
              <div className="card-label">
                <span>{item.skill}</span>
                <span className="mono">{item.english}</span>
              </div>
              <h3>
                <button type="button" onClick={() => setSelected(item)} aria-label={item.name + '详情'}>
                  {item.name}
                </button>
              </h3>
              <p>{item.summary}</p>
              <div className="card-photo">
                <img src={imageOf(item)} alt={item.alt} loading="lazy" width="1360" height="765" />
                <span className="circle"><Plus size={20} /></span>
              </div>
              <a className="card-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="查看 GitHub 个人主页">
                <GitHubIcon /> 查看 GitHub 主页 <ArrowUpRight size={18} />
              </a>
            </article>
          ))}
        </div>
      </section>
      {selected && <ProjectDetail project={selected} onDismiss={() => setSelected(null)} />}
    </>
  )
}
