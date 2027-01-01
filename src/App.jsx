import translations from './translations.json'
import { cloneElement, createContext, isValidElement, useContext, useEffect, useRef, useState } from 'react'
import { NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowDownRight, ArrowLeft, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Terminal, Cloud, Server, Code2, Activity, Workflow, Command, CheckCircle2, Copy, Layers, Database, GraduationCap, BriefcaseBusiness, Globe2, Sparkles, ExternalLink, Sun, Moon, ChevronDown, Check, Instagram } from 'lucide-react'

const profile = {
  name: 'Devansh Mishra',
  initials: 'DM',
  role: 'Project Engineer',
  headline: 'DevOps & Cloud Engineering',
  location: 'India',
  email: 'codewithdevanshh@gmail.com',
  github: 'https://github.com/codewithdevanshh',
  linkedin: 'https://www.linkedin.com/in/devanshhmishra/',


}
const nav = [['Home','/en'],['About','/en/about'],['Skills','/en/skills'],['Projects','/en/projects'],['Experience','/en/experience'],['Education','/en/education'],['Resume','/en/resume'],['Contact','/en/contact']]

const LanguageContext = createContext({ language: 'EN', setLanguage: () => {} })


function LocalizedTree({ children }) {
  const { language } = useContext(LanguageContext)
  const dictionary = translations[language] || {}
  function localize(node) {
    if (typeof node === 'string') {
      const trimmed = node.trim()
      const translated = dictionary[trimmed]
      return translated ? node.replace(trimmed, translated) : node
    }
    if (Array.isArray(node)) return node.map(localize)
    if (!isValidElement(node)) return node
    if (['script', 'style', 'code', 'pre', 'select', 'option'].includes(node.type)) return node
    return cloneElement(node, undefined, localize(node.props.children))
  }
  return localize(children)
}

function Header({theme,setTheme}) {
  const [open,setOpen]=useState(false), [languageOpen,setLanguageOpen]=useState(false), [connectOpen,setConnectOpen]=useState(false), {language,setLanguage}=useContext(LanguageContext), location=useLocation(), headerRef=useRef(null), languageRef=useRef(null), connectRef=useRef(null)
  useEffect(()=>{setOpen(false);setConnectOpen(false)},[location])
  useEffect(()=>{
    const closeMenusOnOutsideClick=(event)=>{
      if(headerRef.current&&!headerRef.current.contains(event.target)){setOpen(false);setLanguageOpen(false);setConnectOpen(false)}
      else {
        if(languageRef.current&&!languageRef.current.contains(event.target))setLanguageOpen(false)
        if(connectRef.current&&!connectRef.current.contains(event.target))setConnectOpen(false)
      }
    }
    const closeOnEscape=(event)=>{if(event.key==='Escape'){setOpen(false);setLanguageOpen(false);setConnectOpen(false)}}
    document.addEventListener('pointerdown',closeMenusOnOutsideClick)
    document.addEventListener('keydown',closeOnEscape)
    return ()=>{document.removeEventListener('pointerdown',closeMenusOnOutsideClick);document.removeEventListener('keydown',closeOnEscape)}
  },[])
  const languages=[['EN','English','English'],['FR','Français','French'],['DE','Deutsch','German'],['ES','Español','Spanish']]
  const selectedLanguage=languages.find(([code])=>code===language)||languages[0]
  return <LocalizedTree><header className="header" ref={headerRef}>
    <NavLink to="/en" className="brand" aria-label="DM — Devansh Mishra home"><span className="brand-mark">DM</span></NavLink>
    <button type="button" className="menu-toggle" onClick={()=>setOpen(value=>!value)} aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-controls="primary-navigation" aria-expanded={open}>{open?<X/>:<Menu/>}</button>
    <nav id="primary-navigation" className={open?'nav nav-open':'nav'}>{nav.map(([label,path])=><NavLink key={path} to={path} end={path==='/en'} onClick={()=>setOpen(false)} className={({isActive})=>isActive?'nav-link active':'nav-link'}>{label}</NavLink>)}</nav>
    <div className="header-actions">
      <div className="language-picker" ref={languageRef}>
        <button type="button" className="language-trigger" onClick={()=>setLanguageOpen(value=>!value)} title="Choose language" aria-haspopup="menu" aria-expanded={languageOpen}>
          <Globe2 size={16}/><span className="language-trigger-code">{selectedLanguage[0]}</span><span className="language-trigger-name">{selectedLanguage[1]}</span><ChevronDown size={14} className={languageOpen?'language-chevron is-open':'language-chevron'}/>
        </button>
        {languageOpen&&<div className="language-menu" role="menu" aria-label="Select language">{languages.map(([code,name,englishName])=><button type="button" role="menuitemradio" aria-checked={language===code} className={language===code?'language-option selected':'language-option'} key={code} onClick={()=>{setLanguage(code);setLanguageOpen(false)}}>
          <span className="language-option-code">{code}</span><span className="language-option-copy"><strong>{name}</strong><small>{englishName}</small></span>{language===code&&<Check size={16} className="language-option-check"/>}
        </button>)}</div>}
      </div>
      <button type="button" className="theme-toggle" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label={`Switch to ${theme==='dark'?'light':'dark'} mode`} aria-pressed={theme==='dark'} title={`Switch to ${theme==='dark'?'light':'dark'} mode`}>{theme==='dark'?<Sun size={17}/>:<Moon size={17}/>}<span>{theme==='dark'?'LIGHT':'DARK'}</span></button>
      <div className="connect-picker" ref={connectRef}>
        <button type="button" className="nav-cta connect-trigger" onClick={()=>setConnectOpen(value=>!value)} aria-haspopup="menu" aria-expanded={connectOpen}>Let's talk <ArrowUpRight size={15}/></button>
        {connectOpen&&<div className="connect-menu" role="menu" aria-label="Choose where to connect">
          <span className="connect-menu-label">CHOOSE WHERE TO CONNECT</span>
          <a role="menuitem" href="https://www.instagram.com/https._.devansh/" target="_blank" rel="noopener noreferrer" onClick={()=>setConnectOpen(false)}><Instagram size={16}/><span><strong>Instagram</strong><small>Follow / message me</small></span><ArrowUpRight size={14}/></a>
          <a role="menuitem" href={profile.linkedin} target="_blank" rel="noopener noreferrer" onClick={()=>setConnectOpen(false)}><Linkedin size={16}/><span><strong>LinkedIn</strong><small>Connect professionally</small></span><ArrowUpRight size={14}/></a>
        </div>}
      </div>
    </div>
  </header></LocalizedTree>
}
function Footer(){return <LocalizedTree><footer className="footer"><div className="footer-brand"><span className="brand-mark">DM</span><div><b>{profile.name}</b><p>Project Engineer · Cloud · DevOps</p></div></div><div className="footer-nav"><span className="eyebrow">NAVIGATE</span>{nav.slice(1).map(([n,p])=><NavLink key={p} to={p}>{n}</NavLink>)}</div><div className="footer-nav"><span className="eyebrow">CONNECT</span><a href={`mailto:${profile.email}`}>Email <ArrowUpRight size={12}/></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={12}/></a><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={12}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span></div></footer></LocalizedTree>}
function Shell({children,theme,setTheme}){return <><Header theme={theme} setTheme={setTheme}/><main id="top"><LocalizedTree>{children}</LocalizedTree></main><Footer/></>}
function Eyebrow({children}){return <span className="eyebrow">{children}</span>}
function PageIntro({kicker,title,accent,desc}){return <LocalizedTree><section className="page-intro container"><Eyebrow>{kicker}</Eyebrow><h1>{title}<br/><em>{accent}</em></h1>{desc&&<p>{desc}</p>}</section></LocalizedTree>}
function SectionHeading({label,n}){return <LocalizedTree><div className="section-heading"><span>{n}</span><h2>{label}</h2><i/></div></LocalizedTree>}
function CTA(){return <LocalizedTree><section className="contact-banner"><div className="container cta-inner"><div><Eyebrow>HAVE A PROJECT OR AN OPPORTUNITY?</Eyebrow><h2>Let's build something<br/><em>meaningful together.</em></h2></div><NavLink to="/en/contact" className="button button-dark">Contact me <ArrowUpRight size={16}/></NavLink></div></section></LocalizedTree>}
function Stat({value,label,detail}){return <LocalizedTree><div className="stat"><strong>{value}</strong><span>{label}</span><small>{detail}</small></div></LocalizedTree>}
function Home({theme,setTheme}){return <Shell theme={theme} setTheme={setTheme}>
  <section className="hero container home-hero">
    <div className="hero-main">
      <div className="hero-copy">
        <div className="hero-kicker"><span className="availability"><i/> OPEN TO RELEVANT OPPORTUNITIES</span><span className="mono">BASED IN {profile.location.toUpperCase()}</span></div>
        <Eyebrow>HELLO, I'M {profile.name.toUpperCase()}</Eyebrow>
        <h1 className="hero-title">Cloud &amp; DevOps Engineering.<br/><em>Building reliable systems.</em></h1>
<p className="hero-desc">At Wipro, I run and monitor CI/CD releases, validate Spring Boot services and investigate application issues on Linux using Splunk and AppDynamics.</p>
<p className="role-line">Project Engineer @ Wipro | Cloud, DevOps &amp; Reliability Engineering</p>
        <div className="hero-actions"><NavLink to="/en/experience" className="button button-light">Explore experience <ArrowUpRight size={16}/></NavLink><NavLink to="/en/projects" className="button button-quiet">View projects <ArrowUpRight size={16}/></NavLink></div>
        <div className="hero-trust"><span><CheckCircle2 size={14}/> Enterprise technology experience</span><span><CheckCircle2 size={14}/> Practical project development</span></div>
      </div>
      <div className="hero-code home-code-card">
        <div className="code-top"><span><i/><i/><i/></span><span>engineering-focus.ts</span><span>01 / 04</span></div>
        <div className="home-code-heading"><span className="mono">ENGINEERING TOOLKIT</span><b>Operations, cloud &amp; delivery</b></div>
        <pre><code><span className="code-purple">const</span> <span className="code-blue">devopsEngineer</span> = {'{'}{ '\n' }  role: <span className="code-green">"Project Engineer"</span>,{ '\n' }  organisation: <span className="code-green">"Wipro"</span>,{ '\n' }  cloud: [<span className="code-green">"AWS EC2"</span>, <span className="code-green">"S3"</span>],{ '\n' }  observability: [<span className="code-green">"Splunk"</span>, <span className="code-green">"AppDynamics"</span>],{ '\n' }  delivery: <span className="code-green">"Azure Repos · CI/CD"</span>,{ '\n' }  focus: <span className="code-green">"Reliable delivery"</span>{ '\n' }{'}'};</code></pre>
        <div className="home-code-footer"><span><i/> AUTOMATE · OBSERVE · IMPROVE</span><span>LINUX / CLOUD / DELIVERY</span></div>
      </div>
    </div>
    <div className="hero-scroll"><span>SCROLL TO EXPLORE <ArrowDownRight size={14}/></span><span className="mono">FROM APPLICATIONS TO RELIABLE SYSTEMS</span></div>
  </section>
  <section className="stats-band home-proof-band"><div className="container stats-grid">
    <Stat value="SQL" label="Application data workflows" detail="CRUD operations · Database work"/>
    <Stat value="AWS" label="Cloud environments" detail="EC2 · S3"/>
    <Stat value="SPLUNK" label="Monitoring &amp; observability" detail="Splunk · AppDynamics"/>
    <Stat value="CI/CD" label="Delivery workflows" detail="Azure Repos · Pipeline activities"/>
  </div></section>
  <section className="section container home-intro-section">
    <SectionHeading n="01" label="Engineering profile"/>
    <div className="home-about"><div><Eyebrow>MY ENGINEERING APPROACH</Eyebrow><h2>Connecting <em>applications, infrastructure and operations.</em></h2></div><div><p>I check releases against application logs, performance signals and SQL data. In my independent projects, I test what happens when a dependency slows down or a deployment fails.</p><NavLink to="/en/about" className="under-link">More about me <ArrowUpRight size={15}/></NavLink></div></div>
    <div className="home-focus-strip"><div><span>01</span><b>Application &amp; data operations</b><small>SQL · CRUD · Data operations</small></div><div><span>02</span><b>Cloud infrastructure</b><small>AWS EC2 · S3 · Linux</small></div><div><span>03</span><b>Monitoring &amp; delivery</b><small>Splunk · AppDynamics · CI/CD</small></div></div>
  </section>
  <section className="section section-muted home-capabilities"><div className="container"><SectionHeading n="02" label="DevOps capabilities"/><div className="capability-grid">
    <Capability icon={<Cloud/>} n="01" title="Cloud operations" text="Supporting AWS EC2 and S3 environment activities while developing cloud infrastructure knowledge."/>
    <Capability icon={<Activity/>} n="02" title="Monitoring &amp; observability" text="Reviewing application logs and performance signals with Splunk and AppDynamics to support issue investigation."/>
    <Capability icon={<Server/>} n="03" title="Linux &amp; systems" text="Use Git in Azure Repos and monitor CI/CD runs for production and non-production releases."/>
    <Capability icon={<Workflow/>} n="04" title="Delivery workflows" text="Working with Azure Repos and participating in CI/CD pipeline activities, while building deeper automation skills."/>
  </div><div className="home-section-link"><NavLink to="/en/skills" className="under-link">Explore technical skills <ArrowUpRight size={15}/></NavLink></div></div></section>
<section className="section container"><SectionHeading n="03" label="Featured projects"/><ProjectPreview/><NavLink className="under-link" to="/en/projects">Project archive <ArrowUpRight/></NavLink></section>  <section className="section experience-preview home-experience"><div className="container"><SectionHeading n="04" label="Professional experience"/><div className="timeline-preview"><div className="timeline-date">28 March 2025 — Present</div><div><Eyebrow>WIPRO</Eyebrow><h3>Project Engineer <span>· India</span></h3><p>SQL workflows, application monitoring, AWS environment activities, Linux server workflows and CI/CD processes.</p></div><NavLink to="/en/experience" className="round-link" aria-label="View professional experience"><ArrowUpRight size={17}/></NavLink></div></div></section>
  <CTA/>
</Shell>}
function Capability({icon,n,title,text}){return <LocalizedTree><article className="capability-card"><div className="capability-top"><span>{n}</span>{icon}</div><h3>{title}</h3><p>{text}</p><span className="card-rule"/></article></LocalizedTree>}
const projectData=[

 {n:'02',type:'FULL STACK',category:'FULL STACK',title:'iNotebook — MERN Notes App',desc:'A full-stack notes application built with the MERN stack. Users can create, view, update and delete personal notes, with authentication and password hashing to keep account access protected.',tags:['MongoDB','Express.js','React','Node.js','Authentication'],state:'SOURCE',url:'https://github.com/codewithdevanshh/inotebook-mern'},
 {n:'03',type:'FRONTEND',category:'WEB',title:'Unsplash Photo Gallery',desc:'Search Unsplash photos and open previews with photographer details. The gallery requires a separate sign-in service.',tags:['JavaScript','Image Search','Responsive UI'],state:'SOURCE',url:'https://github.com/codewithdevanshh/unsplash-photo-gallery'},
 {n:'04',type:'FRONTEND',category:'WEB',title:'Fashion Storefront',desc:'Browse products, filter the catalogue and manage cart and wishlist state with React, Redux Toolkit and a local JSON Server API.',tags:['React','Redux Toolkit','JSON Server'],state:'SOURCE',url:'https://github.com/codewithdevanshh/fashion-storefront'},
 {n:'05',type:'BACKEND',category:'BACKEND',title:'Spring Boot Blog API',desc:'Create posts and attach comments through a Java REST API. Spring validates request data and stores posts and comments in MySQL through JPA.',tags:['Java 21','Spring Boot','JPA','MySQL'],state:'SOURCE',url:'https://github.com/codewithdevanshh/spring-boot-blog-api'}
]
function ProjectPreview(){return <div className="project-grid project-grid-preview">{featured.map(p=><ProjectCard p={p} key={p.n}/>)}</div>}
function ProjectCard({p}){return <LocalizedTree><article className="project-card"><div className={`project-art project-art-${p.n}`} aria-hidden="true"><span>{p.n}</span><div className="art-orbit"/><div className="art-window"><i/><i/><i/><b>{p.title}</b><small>{p.tags.slice(0,3).join(" · ")}</small></div><small>{p.category} / PROJECT</small></div><div className="project-card-body"><div className="project-card-meta"><Eyebrow>{p.type || p.category}</Eyebrow><span className="status">{p.state}</span></div><h3>{p.title}</h3><p>{p.desc}</p><div className="tag-list">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-links">{p.private?<span className="project-private-source" aria-label="Source repository is private">Private source</span>:<a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title} source repository in a new tab`}><Github size={14}/> Source <ArrowUpRight size={13}/></a>}{p.demo&&<a href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={(p.demoLabel||"Live demo")+" — "+p.title}>{p.demoLabel||"Live demo"} <ExternalLink size={13}/></a>}</div>{p.study && <details className="study" lang="en"><summary>Engineering case study</summary>{p.study.map(([k,v])=><div key={k}><h4>{k}</h4><p>{v}</p></div>)}{p.run && <a className="under-link" href={p.run}>View CI evidence ↗</a>}</details>}</div></article></LocalizedTree>}
function About({theme,setTheme}){return <Shell theme={theme} setTheme={setTheme}><PageIntro kicker="ABOUT / 01" title="Interested in" accent="how systems work." desc="Cloud, DevOps and reliability engineering."/><section className="section container about-detail"><div className="about-visual"><div className="about-monogram">DM</div><div className="about-visual-caption">SOFTWARE · SYSTEMS · CURIOSITY</div></div><div className="about-text"><Eyebrow>MY ENGINEERING JOURNEY</Eyebrow><h2>From application workflows to <em>reliable infrastructure.</em></h2><p>At Wipro, I run and monitor CI/CD releases, validate Spring Boot services and investigate application issues on Linux using Splunk and AppDynamics.</p><p>I check releases against application logs, performance signals and SQL data. In my independent projects, I test what happens when a dependency slows down or a deployment fails.</p><div className="about-facts"><div><small>BASED IN</small><b>India</b></div><div><small>PROFESSIONAL FOCUS</small><b>Cloud · DevOps · Operations</b></div><div><small>WORK STYLE</small><b>Curious & hands-on</b></div></div></div></section><section className="section section-muted"><div className="container"><SectionHeading n="02" label="What drives me"/><div className="values-grid"><div><Sparkles/><h3>Craft</h3><p>Thoughtful work, clean execution and attention to the details that shape a good experience.</p></div><div><Command/><h3>Curiosity</h3><p>Asking why, exploring how systems work and staying open to learning something new.</p></div><div><Activity/><h3>Reliability</h3><p>Building habits and workflows that make technology easier to understand and maintain.</p></div></div></div></section><CTA/></Shell>}
const skillGroups=[
 {icon:<Cloud/>,title:'Professional experience',desc:'Wipro · Project Engineer',items:['AWS EC2','AWS S3','Linux','Git','Azure Repos','CI/CD','SQL','Splunk','AppDynamics','PuTTY','WinSCP']},
 {icon:<Code2/>,title:'Independent engineering projects',desc:'ResilienceLab · Lunelle · CrimeAlert',items:['Python','GitHub Actions','Docker','Kubernetes','Terraform','PostgreSQL','Prometheus','Automated testing','Reliability engineering','Security scanning']},
 {icon:<Terminal/>,title:'Currently learning',desc:'ResilienceLab',items:['Kubernetes rollback','Terraform validation','Fault injection']}
]
function Tenure(){
 const now=new Date()
 const months=(now.getFullYear()-2025)*12+now.getMonth()-2-Number(now.getDate()<28)
 const {language}=useContext(LanguageContext)
 const format=new Intl.NumberFormat(language,{style:'unit',unit:'month',unitDisplay:'long'})
 return <span>{format.format(months)}</span>
}
const resumes=['Cloud & DevOps Engineer','SRE & Platform Engineer','Cloud Infrastructure Engineer']
// Map a role to its approved public PDF path only after publication approval.
const approved={}
function Resume(props){return <Shell {...props}><PageIntro kicker="CV" title="Resume" accent="" desc="Available on request."/><section className="section container skill-grid">{resumes.map(role=><article className="skill-panel" key={role}><h2>{role}</h2><a className="under-link" download={approved[role]?true:undefined} href={approved[role]||'mailto:'+profile.email+'?subject='+encodeURIComponent('Resume request — '+role)}>{approved[role]?'Download PDF':'Request resume'} <ArrowUpRight size={15}/></a></article>)}</section></Shell>}
const featured=[
 {n:'01',title:'ResilienceLab',category:'RELIABILITY',private:true,state:'LAB',desc:'Addresses unreliable releases and service outages through controlled failure experiments, recovery measurements and automated release validation.',tags:['Python','Docker','Kubernetes','Prometheus','Terraform'],demo:'https://resilience-lab-site.vercel.app/',demoLabel:'Lab showcase',study:[
 ['Problem','A successful build can hide a broken recovery path. I run controlled experiments against disposable services to check recovery before a release.'],
 ['Experiment design','Python probes measure a local HTTP service before, during and after faults. A separate database lab routes PostgreSQL traffic through Toxiproxy to introduce latency without changing application code.'],
 ['Release decision','I compare observations against thresholds and inspect JSON results. GitHub Actions checks Docker experiments, Kubernetes recovery and rollback, k6 load tests, Prometheus rules, security scans and Terraform validation.'],
 ['Evidence and limits','At commit 31435e4, all 12 jobs passed in run 52492244632. The core suite passed 94 tests with 87.78% coverage. Disposable environments make tests repeatable but cannot establish production capacity. Terraform uses validation and mock tests. The showcase presents results and runs no AWS infrastructure.']]},
 {n:'02',title:'Lunelle',category:'PRODUCT ENGINEERING',private:true,state:'LIVE',desc:'Addresses stock conflicts and fragmented retail operations with a storefront, SKU-based inventory, restricted administration and automated delivery checks.',tags:['Next.js','TypeScript','Supabase','PostgreSQL','GitHub Actions','Vercel'],demo:'https://lunelleskincare.vercel.app/',demoLabel:'Storefront',study:[
 ['Problem','Two shoppers can see the same available item. I test conflicting reservations, duplicate requests and expiry to check that retries do not consume stock twice.'],
 ['System design','Next.js serves the storefront and admin interface. Supabase handles identity and PostgreSQL stores application data. Migrations define database changes. Server authorization and row policies protect restricted operations.'],
 ['Delivery','GitHub Actions checks types, lint, dependencies, admin access, store behaviour and the production build. Vercel serves the public storefront.'],
 ['Evidence and limits','Isolated integration tests covered customer and admin journeys and concurrent reservations. Expiry frees abandoned stock but adds cleanup work. These checks do not verify production migrations, payment collection or shipping.']]},
 {n:'03',title:'CrimeAlert',category:'SECURE WORKFLOWS',private:true,state:'LIVE',desc:'Addresses fragmented incident reporting and accountability with role-based case assignment, lifecycle tracking, private evidence architecture and audit history.',tags:['Next.js','Supabase','PostgreSQL RLS','GitHub Actions','Docker','Kubernetes','Terraform'],demo:'https://crimealert-platform.vercel.app/',demoLabel:'Live demo',study:[
 ['Problem','Incident reports scattered across emails and spreadsheets make ownership, status updates and accountability difficult.'],
 ['System design','Citizen, officer and administrator workflows use server-side authorization and PostgreSQL RLS. Transactional updates enforce legal state changes; private evidence architecture and audit history protect case information.'],
 ['Delivery','GitHub Actions runs application, database, three-browser, accessibility, container security, Kubernetes and Terraform checks. Vercel serves the public fictional incident demonstration.'],
 ['Evidence and limits','The V2 candidate passed all four mandatory CI jobs in run 52966249775. Isolated role lifecycle tests are not proof of hosted authenticated acceptance. The deployed demonstration is not an official emergency service. Kubernetes and Terraform are isolated experiments; no actual AWS deployment is claimed.']]}
]







function Skills({theme,setTheme}){return <Shell theme={theme} setTheme={setTheme}><PageIntro kicker="CAPABILITIES / 02" title="Tools, systems &" accent="technical foundations." desc="Professional experience and independent practice."/><section className="section container"><SectionHeading n="01" label="Skill categories"/><div className="skill-grid">{skillGroups.map((g,i)=><article className="skill-panel" key={g.title}><div className="skill-panel-top"><span>0{i+1}</span>{g.icon}</div><h2>{g.title}</h2><p>{g.desc}</p><div className="skill-chips">{g.items.map(s=><span key={s}>{s}</span>)}</div></article>)}</div></section><CTA/></Shell>}
function Projects({theme,setTheme}){const[filter,setFilter]=useState('ALL');const filters=['ALL','FULL STACK','FRONTEND','BACKEND'];const visible=filter==='ALL'?projectData:projectData.filter(p=>p.type===filter);return <Shell theme={theme} setTheme={setTheme}><PageIntro kicker="WORK / 03" title="Featured projects" accent="" desc="ResilienceLab · Lunelle · CrimeAlert"/><section className="section container"><SectionHeading n="01" label="Engineering case studies"/><ProjectPreview/></section><section className="section container"><SectionHeading n="02" label="Project archive"/><div className="project-filters">{filters.map(f=><button type="button" key={f} className={filter===f?'filter-button active':'filter-button'} onClick={()=>setFilter(f)} aria-pressed={filter===f}>{f}</button>)}</div><div className="project-grid">{visible.map(p=><ProjectCard p={p} key={p.n}/>)}</div></section><CTA/></Shell>}
function Experience({theme,setTheme}){return <Shell theme={theme} setTheme={setTheme}><PageIntro kicker="CAREER / 03" title="Project Engineer" accent="Wipro" desc="Cloud, DevOps and reliability engineering."/><section className="section container"><SectionHeading n="01" label="Professional experience"/><article className="experience-entry"><div className="experience-date">28 March 2025 — Present<Tenure/></div><div className="experience-content"><Eyebrow>WIPRO · INDIA</Eyebrow><h2>Project Engineer</h2><p className="experience-summary">At Wipro, I run and monitor CI/CD releases, validate Spring Boot services and investigate application issues on Linux using Splunk and AppDynamics.</p><ul><li>Use Git in Azure Repos and monitor CI/CD runs for production and non-production releases.</li><li>Work with AWS EC2 and S3 across application environments.</li><li>Validate Spring Boot integrations and deployments with application checks and SQL data operations.</li><li>Investigate Linux logs and transfer files using PuTTY and WinSCP.</li></ul><div className="tag-list">{skillGroups[0].items.map(x=><span key={x}>{x}</span>)}</div></div></article></section><CTA/></Shell>}
function Education({theme,setTheme}){return <Shell theme={theme} setTheme={setTheme}><PageIntro kicker="BACKGROUND / 04" title="Learning is a" accent="continuous process." desc="Academic details and learning milestones that shaped my technical foundation."/><section className="section container"><SectionHeading n="01" label="Education"/><article className="education-placeholder"><GraduationCap size={32}/><div><Eyebrow>Chandigarh Engineering College · CGC Landran</Eyebrow><h2>B.Tech · Computer Science & Engineering</h2><p className="education-dates">Apr 2020 — Apr 2024</p><a className="under-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">View LinkedIn profile <ArrowUpRight size={15}/></a></div></article><SectionHeading n="02" label="Continuous learning"/><div className="learning-list"><div><span>01</span><b>Linux & operating systems</b><small>Unix/Linux administration and shell fundamentals</small></div><div><span>02</span><b>Cloud infrastructure</b><small>AWS services and infrastructure concepts</small></div><div><span>03</span><b>DevOps & automation</b><small>Docker, Terraform, Kubernetes and observability</small></div></div></section><CTA/></Shell>}
function Contact({theme,setTheme}){const[copied,setCopied]=useState(false);async function copy(){try{await navigator.clipboard.writeText(profile.email);setCopied(true);setTimeout(()=>setCopied(false),1800)}catch{window.location.href=`mailto:${profile.email}`}}return <Shell theme={theme} setTheme={setTheme}><PageIntro kicker="CONTACT / 05" title="Let’s talk about" accent="engineering opportunities." desc="Interested in DevOps, cloud operations, platform engineering or infrastructure automation? I’d be glad to connect and discuss relevant opportunities."/><section className="section container contact-layout"><div className="contact-main"><Eyebrow>GET IN TOUCH</Eyebrow><a className="email-link" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight/></a><button className="copy-button" onClick={copy}>{copied?<CheckCircle2 size={15}/>:<Copy size={15}/>} {copied?'COPIED':'COPY EMAIL'}</button><div className="social-links"><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="Open GitHub profile in a new tab"><Github/> GitHub <ArrowUpRight/></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Open LinkedIn profile in a new tab"><Linkedin/> LinkedIn <ArrowUpRight/></a></div><a className="under-link resume-request-link" href={`mailto:${profile.email}?subject=${encodeURIComponent('Resume request')}&body=${encodeURIComponent('Hello, I would like to request your latest resume. Thank you.')}`}>Request a copy of my resume <Mail size={15}/></a></div><aside className="contact-aside"><div><Eyebrow>LOCATION</Eyebrow><p>India · Open to remote conversations</p></div><div><Eyebrow>INTERESTS</Eyebrow><p>DevOps engineering, cloud infrastructure, Linux systems, CI/CD, monitoring and troubleshooting.</p></div><div><Eyebrow>AVAILABILITY</Eyebrow><p>Open to meaningful conversations and relevant opportunities.</p></div></aside></section></Shell>}
function NotFound({theme,setTheme}){return <Shell theme={theme} setTheme={setTheme}><div className="container not-found"><Eyebrow>404 / PAGE NOT FOUND</Eyebrow><h1>Lost in the <em>system.</em></h1><NavLink to="/en" className="button button-light"><ArrowLeft size={16}/> Back home</NavLink></div></Shell>}
const routeSeo = {
 '/en/resume':{title:'Resume | Devansh Mishra',description:'Request a Cloud, DevOps, SRE, platform or infrastructure engineering resume.'},
  '/en': {
    title: 'Devansh Mishra | Project Engineer · Cloud & DevOps',
    description: 'Project Engineer at Wipro working with AWS, Linux and CI/CD. Explore release validation, fault injection and recovery testing in independent projects.',
  },
  '/en/about': {
    title: 'About | Devansh Mishra · Cloud & DevOps',
    description: 'Learn about Devansh Mishra, a Project Engineer at Wipro focused on application operations, cloud infrastructure, Linux, monitoring and DevOps engineering.',
  },
  '/en/skills': {
    title: 'Technical Skills | Devansh Mishra · Cloud & DevOps',
    description: 'Explore professional experience, personal project skills and current learning areas across AWS, Linux, Python, SQL, monitoring and CI/CD.',
  },
  '/en/projects': {
    title: 'Projects | Devansh Mishra · Software & Engineering',
    description: 'Explore reliability testing with ResilienceLab, inventory consistency with Lunelle and secure incident workflows with CrimeAlert.',
  },
  '/en/experience': {
    title: 'Experience | Devansh Mishra · Wipro Project Engineer',
    description: 'Professional experience supporting an enterprise technology engagement at Wipro, including SQL operations, Splunk, AppDynamics, AWS environment activities and CI/CD workflows.',
  },
  '/en/education': {
    title: 'Education | Devansh Mishra · Computer Science',
    description: 'Academic background in Computer Science and Engineering at Chandigarh Engineering College.',
  },
  '/en/contact': {
    title: 'Contact | Devansh Mishra · Cloud & DevOps Opportunities',
    description: 'Contact Devansh Mishra about relevant opportunities in DevOps engineering, cloud operations, platform engineering and infrastructure automation.',
  },
}
function RouteMetadata(){
  const {pathname}=useLocation()
  useEffect(()=>{
    const page=routeSeo[pathname] || {
      title: 'Page not found | Devansh Mishra',
      description: 'The requested page could not be found.',
    }
    const canonical=`https://devanshbuilds.vercel.app${routeSeo[pathname]?pathname:'/en'}`
    document.title=page.title
    const setMeta=(selector,attribute,value)=>{
      let element=document.querySelector(selector)
      if(!element){
        element=document.createElement('meta')
        const [key,val]=selector.match(/\[(name|property)="([^"]+)"\]/).slice(1)
        element.setAttribute(key,val)
        document.head.appendChild(element)
      }
      element.setAttribute(attribute,value)
    }
    setMeta('meta[name="description"]','content',page.description)
    setMeta('meta[name="robots"]','content',routeSeo[pathname]?'index, follow, max-image-preview:large':'noindex, follow')
    setMeta('meta[property="og:title"]','content',page.title)
    setMeta('meta[property="og:description"]','content',page.description)
    setMeta('meta[property="og:url"]','content',canonical)
    setMeta('meta[name="twitter:title"]','content',page.title)
    setMeta('meta[name="twitter:description"]','content',page.description)
    let canonicalLink=document.querySelector('link[rel="canonical"]')
    if(!canonicalLink){canonicalLink=document.createElement('link');canonicalLink.rel='canonical';document.head.appendChild(canonicalLink)}
    canonicalLink.href=canonical
  },[pathname])
  return null
}
function ScrollToTop(){
  const {pathname}=useLocation()
  useEffect(()=>{window.scrollTo(0,0)},[pathname])
  return null
}

export default function App(){const [theme,setTheme]=useState(()=>{try{const saved=localStorage.getItem('portfolio-theme');return saved==='dark'?'dark':'light'}catch{return 'light'}});const [language,setLanguage]=useState(()=>{try{const saved=localStorage.getItem('portfolio-language');return ['EN','FR','DE','ES'].includes(saved)?saved:'EN'}catch{return 'EN'}});useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('portfolio-theme',theme)}catch{}},[theme]);useEffect(()=>{document.documentElement.lang=language.toLowerCase();try{localStorage.setItem('portfolio-language',language)}catch{}},[language]);return <LanguageContext.Provider value={{language,setLanguage}}><ScrollToTop/><RouteMetadata/><Routes><Route path="/" element={<Navigate to="/en" replace/>}/><Route path="/en" element={<Home theme={theme} setTheme={setTheme}/>}/><Route path="/en/about" element={<About theme={theme} setTheme={setTheme}/>}/><Route path="/en/skills" element={<Skills theme={theme} setTheme={setTheme}/>}/><Route path="/en/projects" element={<Projects theme={theme} setTheme={setTheme}/>}/><Route path="/en/experience" element={<Experience theme={theme} setTheme={setTheme}/>}/><Route path="/en/education" element={<Education theme={theme} setTheme={setTheme}/>}/><Route path="/en/contact" element={<Contact theme={theme} setTheme={setTheme}/>}/><Route path="/en/resume" element={<Resume theme={theme} setTheme={setTheme}/>}/><Route path="*" element={<NotFound theme={theme} setTheme={setTheme}/>}/></Routes></LanguageContext.Provider>}