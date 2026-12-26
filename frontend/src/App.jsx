import './App.css'

const projects = [
  {
    number: '01',
    title: 'AI PDF Chatbot',
    eyebrow: 'Retrieval augmented generation',
    problem: 'Finding a specific answer in a long document takes time.',
    solution: 'Ask questions about a PDF and get answers grounded in its content.',
    stack: ['RAG', 'LangChain', 'FastAPI'],
    github: 'https://github.com/ujjwalkr7449/rag-document-chatbot',
    demo: 'https://documentsanalyers.streamlit.app/',
    visual: 'document',
  },
  {
    number: '02',
    title: 'AI-SnapShort',
    eyebrow: 'AI study notes assistant',
    problem: 'Turning study material into useful notes can take extra effort.',
    solution: 'An AI assistant for creating concise study notes from learning material.',
    stack: ['AI', 'Study tools'],
    github: 'https://github.com/ujjwalkr7449/image_rag',
    demo: 'https://snapstudy-frontend-ujjwal7449.vercel.app/',
    visual: 'notes',
  },
  {
    number: '03',
    title: 'AI-Powered E-Commerce Platform',
    eyebrow: 'AI shopping experience',
    problem: 'Choosing an outfit online can be difficult without personal guidance.',
    solution: 'An e-commerce experience with an AI stylist.',
    stack: ['AI', 'E-commerce'],
    github: 'https://github.com/ujjwalkr7449/ira-ai-stylist',
    visual: 'commerce',
  },
  {
    number: '04',
    title: 'Virtual Herbal Garden',
    eyebrow: 'Digital plant discovery',
    problem: 'Exploring herbal plants can be easier with a clear digital guide.',
    solution: 'A virtual space to explore herbal plants and their traditional context.',
    stack: ['Web app', 'Herbal garden'],
    github: 'https://github.com/ujjwalkr7449/Aushadi_veda',
    demo: 'https://aushadiveda.netlify.app/',
    visual: 'garden',
  },
]

const skillGroups = [
  { label: 'AI', items: ['RAG', 'LLM-powered features', 'LangChain'] },
  { label: 'Backend', items: ['FastAPI'] },
  { label: 'Frontend', items: ['React'] },
  { label: 'Database', items: ['Details not provided'] },
  { label: 'Tools', items: ['Details not provided'] },
]

function ArrowIcon({ diagonal = false }) {
  return <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="link-arrow"><path d={diagonal ? 'M4 12 12 4M5 4h7v7' : 'M3 8h9m-4-4 4 4-4 4'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function ProjectVisual({ kind, number }) {
  return (
    <div className={`project-visual visual-${kind}`} aria-label="Screenshot placeholder">
      <div className="visual-window"><span /><span /><span /></div>
      <div className="visual-content">
        <span className="visual-number">PROJECT / {number}</span>
        <div className="visual-art" aria-hidden="true">
          {kind === 'document' && <><div className="doc-sheet"><i /><i /><i /><b /></div><div className="doc-chat"><i /><i /><i /></div></>}
          {kind === 'notes' && <><div className="note-card note-one"><i /><i /><i /></div><div className="note-card note-two"><b>✳</b><i /><i /></div></>}
          {kind === 'commerce' && <><div className="shop-bag"><i /></div><div className="shop-spark">✳</div><div className="shop-dot" /></>}
          {kind === 'garden' && <><div className="plant plant-one"><i /></div><div className="plant plant-two"><i /></div><div className="plant-pot" /></>}
        </div>
        <span className="visual-placeholder">Project image placeholder</span>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Ujjwal Kumar, home"><span className="wordmark-mark">u.</span><span>ujjwal kumar</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#skills">Skills</a>
        </nav>
        <a className="header-contact" href="#contact">Let’s talk <ArrowIcon diagonal /></a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO OPPORTUNITIES</div>
            <h1>Building useful things<br />with <span>code &amp; AI.</span></h1>
            <p className="hero-name">Hi, I’m <strong>Ujjwal Kumar</strong> — Full Stack Developer &amp; AI Engineer.</p>
            <p className="hero-description">I build web apps and LLM-powered features with React, FastAPI and LangChain.</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">View Projects <ArrowIcon /></a><a className="button button-secondary" href="/resume.pdf" download>Download Resume <ArrowIcon diagonal /></a></div>
            <div className="hero-note"><span className="note-line" /> B.Tech CSE · Class of 2026</div>
          </div>
          <div className="hero-art" aria-label="Abstract illustration of a developer workspace">
            <div className="hero-art-grid" />
            <div className="hero-art-label label-top">CREATIVE DEVELOPMENT <span>✳</span></div>
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="hero-card code-card"><div className="code-card-top"><span /><span /><span /><small>hello_world.jsx</small></div><div className="code-lines"><b>01</b><span><em>const</em> builder = {'{'}</span><b>02</b><span>&nbsp;&nbsp;craft: <i>“with intent”</i>,</span><b>03</b><span>&nbsp;&nbsp;focus: <i>“what’s next”</i></span><b>04</b><span>{'}'}</span></div><div className="code-card-bottom"><span className="tiny-spark">✳</span><span>IDEAS → INTERFACES</span></div></div>
            <div className="hero-stamp"><span>DESIGNED<br />TO BUILD</span><b>✳</b></div>
            <div className="hero-art-label label-bottom"><span>WEB · AI · RAG</span><b>●</b></div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-wrap" id="about">
          <div className="section-heading"><span className="section-kicker">01 / A LITTLE ABOUT ME</span><h2>Curious by nature.<br /><span>Builder by choice.</span></h2></div>
          <div className="about-copy"><p>I’m pursuing a <strong>B.Tech in Computer Science &amp; Engineering, graduating in 2026.</strong></p><p>I’m working at <strong>tnpLab</strong>, building experience across software and AI.</p><p>My focus is on <strong>RAG systems and full stack apps</strong> that make complex ideas easier to use.</p><a className="text-link" href="#contact">A little more? Let’s connect <ArrowIcon diagonal /></a></div>
        </section>

        <section className="projects section-wrap" id="projects">
          <div className="section-topline"><div><span className="section-kicker">02 / SELECTED WORK</span><h2>Things I’ve <span>worked on.</span></h2></div><p>Some experiments, some real-world builds.<br />All made with a love for solving problems.</p></div>
          <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.number}>
            <ProjectVisual kind={project.visual} number={project.number} />
            <div className="project-info"><div className="project-title-row"><div><span className="project-eyebrow">{project.eyebrow}</span><h3>{project.title}</h3></div><span className="project-index">{project.number}</span></div>
              <div className="project-details"><div><span className="detail-label">THE PROBLEM</span><p>{project.problem}</p></div><div><span className="detail-label">THE APPROACH</span><p>{project.solution}</p></div></div>
              <div className="project-footer"><div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="project-links"><a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowIcon diagonal /></a>}</div></div>
            </div>
          </article>)}</div>
        </section>

        <section className="experience section-wrap" id="experience">
          <div className="section-heading"><span className="section-kicker">03 / WHERE I’VE BEEN</span><h2>Experience &amp;<br /><span>learning.</span></h2></div>
          <div className="timeline"><article className="timeline-item"><span className="timeline-marker" /><div className="timeline-meta"><span>01</span><span>WORK EXPERIENCE</span></div><div className="timeline-main"><h3>tnpLab</h3><p>Working at tnpLab.</p></div><ArrowIcon diagonal /></article><article className="timeline-item"><span className="timeline-marker" /><div className="timeline-meta"><span>02</span><span>WORK EXPERIENCE</span></div><div className="timeline-main"><h3>Yuga Yatra Retail</h3><p>Experience at Yuga Yatra Retail.</p></div><ArrowIcon diagonal /></article></div>
        </section>

        <section className="skills section-wrap" id="skills">
          <div className="section-topline"><div><span className="section-kicker">04 / MY TOOLKIT</span><h2>Tools for the <span>job.</span></h2></div><p>A growing toolkit for building<br />thoughtful, useful software.</p></div>
          <div className="skills-grid">{skillGroups.map((group, index) => <article className="skill-group" key={group.label}><span className="skill-number">0{index + 1}</span><h3>{group.label}</h3><div>{group.items.map((item) => <span className={item === 'Details not provided' ? 'skill-pill skill-placeholder' : 'skill-pill'} key={item}>{item}</span>)}</div></article>)}</div>
        </section>

        <section className="contact section-wrap" id="contact"><div className="contact-kicker"><span className="status-dot" /> 05 / GET IN TOUCH</div><div className="contact-content"><h2>Have a good<br />one in <span>mind?</span></h2><div className="contact-right"><p>Have a project, an idea, or just want to say hi? My inbox is open.</p><a className="email-link" href="mailto:ujjwalkr7449@gmail.com">ujjwalkr7449@gmail.com <ArrowIcon diagonal /></a><div className="social-links"><a href="https://github.com/ujjwalkr7449" target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a><a href="https://www.linkedin.com/in/ujjwalllkumar/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a></div></div></div></section>
      </main>
      <footer className="site-footer"><a className="wordmark" href="#home"><span className="wordmark-mark">u.</span><span>ujjwal kumar</span></a><span>BUILT WITH CURIOSITY · 2026</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  )
}

export default App
