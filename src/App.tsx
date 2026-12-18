import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Award, BookOpen, BrainCircuit, BriefcaseBusiness, CalendarDays, Check, ChevronDown, Cloud, Code2, Copy, Database, Download, ExternalLink, Github, GraduationCap, Layers, Linkedin, Mail, Maximize2, Menu, Network, Server, ShieldCheck, TestTube2, X, Zap } from 'lucide-react'
import { aiStages, certificates, experiences, profile, projects, skills } from './data'

const sections = [{id:'experience',title:'Experience'},{id:'projects',title:'Projects'},{id:'skills',title:'Skills'},{id:'certifications',title:'Certifications'},{id:'contact',title:'Contact'}]
const iconMap = { server:Server, brain:BrainCircuit, code:Code2, network:Network, shield:ShieldCheck, database:Database, test:TestTube2, cloud:Cloud }
type Preview = {src:string; title:string}
function External({url,children,className='',label}:{url:string;children:ReactNode;className?:string;label?:string}){
 return <a href={url} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>{children}</a>
}
function Socials(){return <div className="socials">
 <External url={profile.github} label="GitHub"><Github size={20}/></External>
 <External url={profile.linkedin} label="LinkedIn"><Linkedin size={20}/></External>
 <External url={profile.leetcode} label="LeetCode"><Code2 size={20}/></External>
 <a href={'mailto:'+profile.email} aria-label="Email"><Mail size={20}/></a>
 </div>}
function Section({id,title,children,subtitle}:{id:string;title:string;children:ReactNode;subtitle?:string}){
 return <section className="section container" id={id}><motion.div initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'0px 0px -25px 0px'}} transition={{duration:.4}}><div className="section-heading"><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</div>{children}</motion.div></section>
}
function Tags({items}:{items:string[]}){return <div className="tags">{items.map(t=><span key={t}>{t}</span>)}</div>}
function Header(){
 const [open,setOpen]=useState(false), [active,setActive]=useState('')
 const location=useLocation(), home=location.pathname==='/'
 useEffect(()=>{setOpen(false);setActive('')},[location.pathname,location.hash])
 useEffect(()=>{
  if(!home)return
  const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)})},{rootMargin:'-25% 0px -55% 0px'})
  sections.forEach(s=>{const el=document.getElementById(s.id);if(el)observer.observe(el)})
  return ()=>observer.disconnect()
 },[home])
 return <header className="nav"><div className="container nav-inner">
 <Link className="brand" to="/#home" aria-label="Devdeep Goyal home">DG<span>.</span></Link>
 <nav className={'nav-links '+(open?'open':'')} aria-label="Main navigation">{sections.map(s=><Link key={s.id} to={'/#'+s.id} className={active===s.id?'active':''} onClick={()=>setOpen(false)}>{s.title}</Link>)}</nav>
 <div className="nav-actions"><a className="button small outline" href={profile.resume} download><Download size={15}/> Resume</a><button className="menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
 </div></header>
}
function RouteEffects(){const location=useLocation();useEffect(()=>{
 if(location.hash){requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'smooth'}))}
 else window.scrollTo({top:0,behavior:'instant'})
 const p=projects.find(p=>location.pathname==='/projects/'+p.id);document.title=p?p.title+' | Devdeep Goyal':'Devdeep Goyal | Software Engineer'
 },[location]);return null}
function Hero(){return <section id="home" className="hero container">
 <div className="hero-copy"><motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.55}}>
 <div className="availability"><span/>Available for immediate joining</div>
 <p className="hero-kicker">Hi, I'm</p><h1>Devdeep<br className="desktop-break"/> Goyal<span>.</span></h1>
 <h2>Software Engineer</h2><p className="specialties">Backend Engineering <span>·</span> Generative AI</p>
 <p className="hero-summary">{profile.summary}</p>
 <div className="hero-actions"><Link className="button primary" to="/#experience">Explore my work <ArrowDown size={18}/></Link><a className="button outline" href={profile.resume} download><Download size={18}/> Download resume</a></div>
 <Socials/></motion.div></div>
 <motion.div initial={{opacity:0,scale:.97}} animate={{opacity:1,scale:1}} transition={{duration:.65,delay:.1}} className="portrait-stage">
 <div className="portrait-orbit"/><div className="portrait-frame"><img src="/images/portrait.webp" alt="Devdeep Goyal" width="628" height="718" fetchPriority="high"/></div>
 <div className="float-tag tag-java"><Code2 size={18}/> Java</div><div className="float-tag tag-ai"><BrainCircuit size={18}/> AI / RAG</div><div className="float-tag tag-python"><Server size={18}/> Spring Boot</div>
 </motion.div>
 </section>}
function Metrics(){return <div className="container metrics" aria-label="Engineering impact">{[{value:'1+ year',label:'Professional experience',icon:BriefcaseBusiness},{value:'O(N²) → O(N)',label:'API processing complexity',icon:Zap},{value:'63% → 85%',label:'Automated test coverage',icon:TestTube2}].map(m=><div className="metric" key={m.label}><m.icon size={19}/><strong>{m.value}</strong><span>{m.label}</span></div>)}</div>}
function Experience(){const [expanded,setExpanded]=useState<boolean[]>([false,false]);return <Section id="experience" title="Professional Experience" subtitle="Building software, improving systems and solving real engineering problems."><div className="timeline">{experiences.map((e,i)=><article className={'experience-card '+(e.current?'current':'')} key={e.company}><span className="timeline-dot"/><div className="experience-header"><div className="company-mark">{e.initials}</div><div><h3>{e.company}</h3><p className="role">{e.role}</p></div><div className="experience-date"><span><CalendarDays size={15}/>{e.dates}</span><small>{e.type}</small></div></div><p className="experience-summary">{e.summary}</p><button className="text-button" aria-expanded={expanded[i]} aria-controls={'experience-panel-'+i} onClick={()=>setExpanded(v=>v.map((x,j)=>i===j?!x:x))}>{expanded[i]?'Show less':'Know more'}<ChevronDown className={expanded[i]?'rotated':''} size={18}/></button>
 <AnimatePresence initial={false}>{expanded[i]&&<motion.div id={'experience-panel-'+i} initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.25}} className="experience-expanded"><h4>Technologies & skills</h4><Tags items={e.skills}/><h4>Key contributions</h4><ul className="contributions">{e.contributions.map(c=><li key={c.title}><strong>{c.title}</strong><p>{c.text}</p></li>)}</ul></motion.div>}</AnimatePresence>
 </article>)}</div></Section>}
function ProjectShowcase(){return <Section id="projects" title="Personal Projects" subtitle="Two applications built from the ground up, with a focus on architecture and engineering decisions."><div className="project-list">{projects.map((p,i)=><article className={'project-card '+p.accent+(i===1?' reverse':'')} key={p.id}><Link to={'/projects/'+p.id} className={'project-visual '+p.id} aria-label={'Explore '+p.title}><img src={p.image} alt={p.imageAlt} loading="lazy"/><span className="visual-link"><Maximize2 size={15}/> Architecture</span></Link><div className="project-copy"><p className="category">{p.category}</p><h3>{p.title}</h3><p className="project-subtitle">{p.subtitle}</p><p>{p.description}</p><div className="project-highlights">{p.highlights.map(h=><span key={h}><Check size={14}/>{h}</span>)}</div><Tags items={p.stack}/><div className="project-actions"><Link to={'/projects/'+p.id} className="button primary">Explore project <ArrowUpRight size={17}/></Link><External url={p.repos[0].url} className="button outline"><Github size={18}/> GitHub</External></div></div></article>)}</div></Section>}
function Skills(){return <Section id="skills" title="Skills & Technologies"><div className="skill-grid">{skills.map((g,i)=>{const Icon=iconMap[g.icon as keyof typeof iconMap];return <article className={'skill-card '+(i<2?'featured ':'')+(g.accent||'')} key={g.title}><div className="skill-heading"><div className="skill-icon"><Icon size={23}/></div><h3>{g.title}</h3></div><Tags items={g.items}/></article>})}</div></Section>}
function Certificates({preview}:{preview:(p:Preview)=>void}){return <Section id="certifications" title="Certifications"><div className="certificate-grid">{certificates.map(c=><button className="certificate-card" key={c.name} onClick={()=>preview({src:c.image,title:c.name})}><div className="certificate-image"><img loading="lazy" src={c.image} alt={c.name+' certificate'}/><span><Maximize2 size={16}/></span></div><div className="certificate-info"><p>{c.issuer} · {c.detail}</p><h3>{c.name}</h3><span>View certificate <ArrowUpRight size={15}/></span></div></button>)}</div></Section>}
function Education(){return <Section id="education" title="Education"><article className="education-card"><div className="education-icon"><GraduationCap size={32}/></div><div><h3>Bhilai Institute of Technology, Durg</h3><p>Bachelor of Technology in Computer Science and Engineering</p><span>Nov 2021 – Jul 2025</span></div></article></Section>}
function Contact(){const [copied,setCopied]=useState(false);useEffect(()=>{if(copied){const t=setTimeout(()=>setCopied(false),2000);return()=>clearTimeout(t)}},[copied]);return <section id="contact" className="section container"><div className="contact-card"><div className="availability"><span/> Available for immediate joining</div><h2>Let's work together.</h2><p>Open to software engineering opportunities focused on backend systems and Generative AI.</p><div className="contact-actions"><a className="button primary" href={'mailto:'+profile.email}><Mail size={18}/> Get in touch <ArrowUpRight size={16}/></a><button className="button outline" onClick={async()=>{try{await navigator.clipboard.writeText(profile.email);setCopied(true)}catch{window.prompt('Copy email address',profile.email)}}}>{copied?<Check size={17}/>:<Copy size={17}/>} {copied?'Copied!':'Copy email'}</button></div><a className="email-text" href={'mailto:'+profile.email}>{profile.email}</a><Socials/></div></section>}
function Home({preview}:{preview:(p:Preview)=>void}){return <><Hero/><Metrics/><Experience/><ProjectShowcase/><Skills/><Certificates preview={preview}/><Education/><Contact/></>}
function Figure({src,title,preview}:{src:string;title:string;preview:(p:Preview)=>void}){return <button className="diagram" onClick={()=>preview({src,title})}><img src={src} alt={title} loading="lazy"/><span>{title}<Maximize2 size={18}/></span></button>}
function DetailSection({title,children}:{title:string;children:ReactNode}){return <section className="detail-section"><h2>{title}</h2>{children}</section>}
function FeatureGrid({items}:{items:{title:string;text:string}[]}){return <div className="feature-grid">{items.map(f=><article key={f.title}><h3>{f.title}</h3><p>{f.text}</p></article>)}</div>}
function Pipeline(){const [step,setStep]=useState(0);return <div className="pipeline"><div className="pipeline-steps">{aiStages.map((s,i)=><button key={s.title} className={step===i?'selected':''} onClick={()=>setStep(i)} aria-pressed={step===i}><span>{String(i+1).padStart(2,'0')}</span>{s.title}</button>)}</div><div className="pipeline-detail"><h3>{aiStages[step].title}</h3><p>{aiStages[step].description}</p><div className="pipeline-nav"><button disabled={step===0} onClick={()=>setStep(s=>s-1)} className="button outline small"><ArrowLeft size={16}/> Previous</button><span>{step+1} / {aiStages.length}</span><button disabled={step===aiStages.length-1} onClick={()=>setStep(s=>s+1)} className="button outline small">Next <ArrowRight size={16}/></button></div></div></div>}
function RatingDemo(){const [rating,setRating]=useState(4.2),[count,setCount]=useState(10),[score,setScore]=useState(3);const result=(rating*count+score)/(count+1);return <div className="rating-demo"><p className="muted">Try the running-average calculation using an illustrative 1–5 rating scale. This demonstrates aggregation, not the underlying condition-comparison algorithm.</p>{[{label:'Existing seller rating',value:rating,min:1,max:5,step:.1,set:setRating},{label:'Previous rated purchases',value:count,min:0,max:100,step:1,set:setCount},{label:'New credibility score',value:score,min:1,max:5,step:.1,set:setScore}].map((input,i)=><label className="slider-label" key={input.label} htmlFor={'rating-'+i}><div>{input.label}<strong>{input.step===1?input.value:input.value.toFixed(1)}</strong></div><input id={'rating-'+i} type="range" min={input.min} max={input.max} step={input.step} value={input.value} onChange={e=>input.set(Number(e.target.value))}/></label>)}<div className="formula">R<sub>new</sub> = ({rating.toFixed(1)} × {count} + {score.toFixed(1)}) / {count+1}</div><div className="rating-results"><div><span>Previous rating</span><strong>{count?rating.toFixed(2):'N/A'}</strong></div><div><span>Updated rating</span><strong className="blue-text" aria-live="polite">{result.toFixed(2)}</strong></div></div><div className="complexity"><span>Full recalculation <b>O(N)</b></span><ArrowRight size={18}/><span>Incremental update <b className="blue-text">O(1)</b></span></div><button className="button outline small" onClick={()=>{setRating(4.2);setCount(10);setScore(3)}}>Reset values</button></div>}
function Learnova({preview}:{preview:(p:Preview)=>void}){return <>
 <DetailSection title="Problem & solution"><p>Creating assessments from study documents manually is time-consuming. Learnova combines an AI question-generation service with a secure assessment platform so faculty can create, publish and evaluate tests, while students can take assessments and review their results.</p></DetailSection>
 <DetailSection title="System architecture"><div className="architecture-flow"><div><Code2/><strong>React frontend</strong><span>Student, faculty & admin interface</span></div><ArrowRight/><div><Server/><strong>Spring Boot backend</strong><span>REST APIs, JWT, PostgreSQL, reporting</span></div><ArrowRight/><div><BrainCircuit/><strong>FastAPI AI service</strong><span>PDF processing, embeddings, MCQs</span></div></div><Figure src="/images/learnova-architecture.webp" title="Learnova AI service — data flow diagram" preview={preview}/></DetailSection>
 <DetailSection title="AI question-generation pipeline"><Pipeline/></DetailSection>
 <DetailSection title="Assessment lifecycle & core features"><FeatureGrid items={[
 {title:'Authentication & roles',text:'JWT authentication, BCrypt password hashing and role-based access for admin, faculty, student and self-user roles.'},
 {title:'Test creation & publishing',text:'Configure duration, marks and generated questions; publish secure sessions with independent access tokens, availability windows and participant limits.'},
 {title:'Student assessment',text:'Join through secure links, resume unfinished assessments, submit responses and review previous results.'},
 {title:'Faculty analytics',text:'Track each session independently with student-wise scores, highest and lowest scores, averages, leaderboards and session history.'},
 {title:'Automated reporting',text:'A scheduler detects expired sessions, generates HTML reports and emails faculty, with duplicate-report prevention.'},
 {title:'Administration',text:'Manage users, view assessments and attempts, and monitor platform usage.'}
 ]}/></DetailSection>
 <DetailSection title="Engineering decisions"><FeatureGrid items={[
 {title:'Independent services',text:'Separate React, Spring Boot and FastAPI repositories isolate UI, business workflows and AI processing.'},
 {title:'Topic-aware generation',text:'Semantic topic aggregation and question blueprints help distribute questions across the requested topics.'},
 {title:'Validation and retries',text:'Semantic duplicate detection, question-count validation and topic-specific retries help reduce duplicates and satisfy the requested assessment size.'},
 {title:'Session isolation',text:'The same test can be published repeatedly without overwriting analytics or attempts belonging to prior sessions.'}
 ]}/></DetailSection>
 </>}
function ReValue({preview}:{preview:(p:Preview)=>void}){return <>
 <DetailSection title="Problem & solution"><p>Second-hand marketplaces suffer from an information gap: sellers may advertise products in better condition than buyers receive, and conventional star ratings may not reflect description accuracy. ReValue introduces a condition-based credibility engine supported by purchase-verified feedback to make seller ratings more meaningful.</p></DetailSection>
 <DetailSection title="Seller credibility engine"><div className="credibility-flow"><div><strong>Advertised condition</strong><span>Seller-provided description</span></div><span>+</span><div><strong>Received condition</strong><span>Verified buyer feedback</span></div><ArrowRight/><div className="engine"><ShieldCheck/><strong>Credibility score</strong><span>Condition comparison</span></div></div><p>The seller’s overall rating is maintained as a running average of credibility scores. Using the stored average and rated-purchase count avoids retrieving every historical review for each new purchase.</p><div className="formula">R<sub>new</sub> = (R<sub>old</sub> × N + S) / (N + 1)</div><p className="muted">N is the previous rated purchase count; S is the newly calculated credibility score.</p><RatingDemo/></DetailSection>
 <DetailSection title="Backend system architecture"><p>A layered Spring Boot application separates authentication, REST controllers, business services and data persistence through JPA/Hibernate and PostgreSQL.</p><Figure src="/images/revalue-architecture.webp" title="ReValue backend system architecture" preview={preview}/></DetailSection>
 <DetailSection title="Level 1 data flow"><Figure src="/images/revalue-dfd.webp" title="ReValue marketplace — Level 1 DFD" preview={preview}/></DetailSection>
 <DetailSection title="Core marketplace modules"><FeatureGrid items={[
 {title:'Authentication',text:'Secure JWT-based access and BCrypt password hashing for buyer and seller accounts.'},
 {title:'Product catalog',text:'Create product listings with advertised conditions and multipart image uploads.'},
 {title:'Cart & orders',text:'REST APIs for cart management and the purchase lifecycle.'},
 {title:'Automated delivery',text:'Spring Scheduler simulates order lifecycle progression.'},
 {title:'Verified reviews',text:'Only eligible completed purchases can be reviewed; duplicate reviews are prevented.'},
 {title:'Rating engine',text:'Incremental seller and product rating updates avoid unnecessary historical data processing.'}
 ]}/></DetailSection>
 <DetailSection title="Engineering decisions"><FeatureGrid items={[
 {title:'Layered architecture',text:'Controllers, service logic and repositories separate responsibilities and improve maintainability.'},
 {title:'Data integrity',text:'Purchase verification and duplicate-review constraints protect the credibility of ratings.'},
 {title:'Efficient aggregation',text:'A running average reduces the rating update calculation from O(N) to O(1).'},
 {title:'Relational modeling',text:'JPA entities, DTOs and PostgreSQL represent users, products, carts, orders and reviews.'}
 ]}/></DetailSection>
 </>}
function ProjectPage({preview}:{preview:(p:Preview)=>void}){const {id}=useParams(),p=projects.find(p=>p.id===id);if(!p)return <NotFound/>;return <main className={'case-study container '+p.accent}><Link className="back-link" to="/#projects"><ArrowLeft size={19}/> Back to personal projects</Link><div className="case-hero"><p className="category">{p.category}</p><h1>{p.title}</h1><h2>{p.subtitle}</h2><p>{p.description}</p><Tags items={p.stack}/><div className="case-repos">{p.repos.map(r=><External key={r.label} className="button outline" url={r.url}><Github size={18}/>{r.label}<ExternalLink size={15}/></External>)}</div></div><div className="case-metrics">{p.highlights.map(h=><div key={h}><Check size={20}/>{h}</div>)}</div>{id==='learnova'?<Learnova preview={preview}/>:<ReValue preview={preview}/>}<DetailSection title="Source code"><p>Explore the implementation on GitHub.</p><div className="case-repos">{p.repos.map(r=><External url={r.url} key={r.label} className="button outline"><Github size={18}/>{r.label}<ArrowUpRight size={16}/></External>)}</div></DetailSection><div className="next-project"><Link to="/#projects" className="button outline"><ArrowLeft size={17}/> Portfolio</Link><Link to={'/projects/'+(id==='learnova'?'revalue':'learnova')} className="button primary">Next project <ArrowRight size={17}/></Link></div></main>}
function NotFound(){return <main className="container not-found"><h1>Page not found</h1><Link to="/" className="button primary">Return home</Link></main>}
function Modal({preview,close}:{preview:Preview;close:()=>void}){const ref=useRef<HTMLDialogElement>(null);const [zoom,setZoom]=useState(1);useEffect(()=>{const el=ref.current;el?.showModal();const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=old;el?.close()}},[]);return <dialog ref={ref} className="preview-dialog" onCancel={close} onClick={e=>{if(e.target===e.currentTarget)close()}}><div className="modal-bar"><strong>{preview.title}</strong><div><button className="button small outline" onClick={()=>setZoom(z=>z===1?1.75:1)}>{zoom===1?'Zoom in':'Fit'}</button><a className="button small outline" href={preview.src} target="_blank" rel="noreferrer" aria-label="Open original image"><ExternalLink size={17}/></a><button className="icon-button" onClick={close} aria-label="Close preview"><X/></button></div></div><div className="modal-image"><img src={preview.src} alt={preview.title} style={zoom===1?{}:{width:'175%',maxWidth:'none',maxHeight:'none'}}/></div></dialog>}
function Footer(){return <footer className="container footer"><span>© {new Date().getFullYear()} Devdeep Goyal</span><Socials/><Link to="/#home" className="back-link">Back to top <ArrowUp size={16}/></Link></footer>}
export default function App(){const [preview,setPreview]=useState<Preview|null>(null);return <><RouteEffects/><Header/><Routes><Route path="/" element={<main><Home preview={setPreview}/></main>}/><Route path="/projects/:id" element={<ProjectPage preview={setPreview}/>}/><Route path="*" element={<NotFound/>}/></Routes><Footer/>{preview&&<Modal preview={preview} close={()=>setPreview(null)}/>}</>}
