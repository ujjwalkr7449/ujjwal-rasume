import './App.css'
import { projects, projectPath } from './projects.js'

const skillGroups = [
  { label: 'AI', items: ['LLM applications', 'RAG', 'Prompt engineering', 'Embeddings', 'Semantic search', 'FAISS', 'LangChain', 'LangGraph', 'CrewAI', 'AutoGen (familiar)', 'LlamaIndex (familiar)', 'Hugging Face', 'OpenAI API', 'Groq API', 'AWS Bedrock (familiar)', 'Guardrails', 'Human-in-the-Loop'] },
  { label: 'Backend', items: ['Python', 'FastAPI', 'REST APIs', 'JWT', 'SQLAlchemy', 'Node.js', 'Express.js'] },
  { label: 'Frontend', items: ['React.js', 'Streamlit','HTML', 'CSS'] },
  { label: 'Database', items: ['SQL', 'MySQL', 'MongoDB'] },
  { label: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Vercel', 'Netlify'] },
]

function ArrowIcon({ diagonal = false }) {
  return <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="link-arrow"><path d={diagonal ? 'M4 12 12 4M5 4h7v7' : 'M3 8h9m-4-4 4 4-4 4'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function ProjectVisual({ kind, number, title }) {
  return (
    <div className={`project-visual visual-${kind}`} role="img" aria-label={`Illustrative project thumbnail for ${title}`}>
      <div className="visual-window"><span /><span /><span /></div>
      <div className="visual-content">
        <span className="visual-number">PROJECT / {number}</span>
        <div className="visual-art" aria-hidden="true">
          {kind === 'document' && <><div className="doc-sheet"><i /><i /><i /><b /></div><div className="doc-chat"><i /><i /><i /></div></>}
          {kind === 'notes' && <><div className="note-card note-one"><i /><i /><i /></div><div className="note-card note-two"><b>✳</b><i /><i /></div></>}
          {kind === 'commerce' && <><div className="shop-bag"><i /></div><div className="shop-spark">✳</div><div className="shop-dot" /></>}
          {kind === 'garden' && <><div className="plant plant-one"><i /></div><div className="plant plant-two"><i /></div><div className="plant-pot" /></>}
        </div>
        <span className="visual-placeholder">Illustrative thumbnail</span>
      </div>
    </div>
  )
}

export function ProjectPage({ project }) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="/#home"><span className="wordmark-mark">u.</span><span>ujjwal kumar</span></a>
        <nav className="main-nav" aria-label="Main navigation"><a href="/#about">About</a><a href="/#projects">Projects</a><a href="/#experience">Experience</a><a href="/#skills">Skills</a></nav>
        <a className="header-contact" href="/#contact">Let’s talk <ArrowIcon diagonal /></a>
      </header>
      <main className="project-page">
        <a className="back-link" href="/#projects">← All projects</a>
        <div className="project-page-heading"><span className="section-kicker">PROJECT / {project.number} · {project.eyebrow}</span><h1>{project.title}</h1><p>{project.description}</p></div>
        <ProjectVisual kind={project.visual} number={project.number} title={project.title} />
        <div className="project-page-body">
          <div><h2>The problem</h2><p>{project.problem}</p></div>
          <div><h2>The approach</h2><p>{project.solution}</p></div>
          <div><h2>Implementation details</h2><ul>{project.implementation.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div><h2>Technology stack</h2><div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div>
        </div>
        <div className="hero-actions"><a className="button button-primary" href={project.github} target="_blank" rel="noreferrer">View GitHub <ArrowIcon diagonal /></a>{project.demo && <a className="button button-secondary" href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowIcon diagonal /></a>}</div>
        <p className="project-page-author">Built by <a href="/about/">Ujjwal Kumar, AI Engineer and Full Stack Developer</a>.</p>
        <div className="related-projects"><h2>More projects</h2>{projects.filter((item) => item.slug !== project.slug).map((item) => <a key={item.slug} href={projectPath(item)}>{item.title} <ArrowIcon /></a>)}</div>
      </main>
      <footer className="site-footer"><a className="wordmark" href="/#home"><span className="wordmark-mark">u.</span><span>ujjwal kumar</span></a><a href="/#contact" className="back-top">CONTACT</a></footer>
    </div>
  )
}

export function AboutPage() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="/#home"><span className="wordmark-mark">u.</span><span>ujjwal kumar</span></a>
        <nav className="main-nav" aria-label="Main navigation"><a href="/#projects">Projects</a><a href="/#experience">Experience</a><a href="/#skills">Skills</a></nav>
        <a className="header-contact" href="/#contact">Let’s talk <ArrowIcon diagonal /></a>
      </header>
      <main className="project-page about-page">
        <a className="back-link" href="/">← Portfolio home</a>
        <div className="about-page-intro"><div><span className="section-kicker">ABOUT THE DEVELOPER</span><h1>Ujjwal Kumar</h1><p>AI Engineer and Full Stack Developer based in Bhopal, India.</p></div><img src="/ujjwal.png" alt="Portrait of Ujjwal Kumar" /></div>
        <div className="project-page-body">
          <div><h2>Professional focus</h2><p>I build full stack web applications and LLM-powered features with React, Python, FastAPI, LangChain, and vector search. My projects include a PDF question-answering chatbot, a study notes assistant, an e-commerce platform, and a virtual herbal garden.</p></div>
          <div><h2>Work experience</h2><h3>AI Full Stack Software Developer · tnpLab Private Limited</h3><p>March 2026 – Present. I build RAG question-answering and chatbot features, develop React and FastAPI applications, design database schemas and JWT-secured endpoints, and collaborate using Git.</p><h3>Software Engineer Intern · Yuga Yatra Retail</h3><p>June 2025 – August 2025. I wrote and tested Python and JavaScript, fixed bugs, and supported feature development with the engineering team.</p></div>
          <div><h2>Education</h2><p>I completed B.Tech CSE at Sagar Institute of Science and Technology (SISTEC), Bhopal, affiliated with Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), in 2026. I completed Class X and XII at Kendriya Vidyalaya NTPC, Kahalgaon, Bhagalpur, Bihar.</p></div>
          <div><h2>Projects</h2><div className="related-projects">{projects.map((project) => <a key={project.slug} href={projectPath(project)}>{project.title} <ArrowIcon /></a>)}</div></div>
          <div><h2>Connect</h2><div className="related-projects"><a href="https://www.linkedin.com/in/ujjwalllkumar/" rel="me noreferrer">LinkedIn <ArrowIcon diagonal /></a><a href="https://github.com/ujjwalkr7449" rel="me noreferrer">GitHub <ArrowIcon diagonal /></a><a href="mailto:ujjwalkr7449@gmail.com">Email <ArrowIcon /></a></div></div>
        </div>
      </main>
      <footer className="site-footer"><a className="wordmark" href="/"><span className="wordmark-mark">u.</span><span>ujjwal kumar</span></a><a href="/#contact" className="back-top">CONTACT</a></footer>
    </div>
  )
}

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Ujjwal Kumar, home"><span className="wordmark-mark">u.</span><span>ujjwal kumar</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#services">Services</a><a href="#skills">Skills</a>
        </nav>
        <a className="header-contact" href="#contact">Let’s talk <ArrowIcon diagonal /></a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> FREELANCE AI &amp; SOFTWARE DEVELOPMENT</div>
            <h1>Ujjwal Kumar <span>– AI Engineer &amp; Full Stack Developer</span></h1>
            <p className="hero-name"><strong>AI Engineer &amp; Freelance Full Stack Developer</strong> · B.Tech CSE, SISTEC (RGPV), Bhopal · 2026.</p>
            <p className="hero-description">I build end-to-end AI products, software, and web applications with React, Python/FastAPI, RAG, LangChain, and vector search.</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">View Projects <ArrowIcon /></a><a className="button button-secondary" href="/resume.pdf" download>Download Resume <ArrowIcon diagonal /></a></div>
            <div className="hero-note"><span className="note-line" /> Python · React · FastAPI · RAG</div>
          </div>
          <div className="hero-art portrait-art">
            <img className="hero-photo" src="/ujjwal.png" alt="Portrait of Ujjwal Kumar, AI Engineer and Full Stack Developer" fetchPriority="high" />
            <div className="portrait-shade" />
            <div className="portrait-caption"><span>UJJWAL KUMAR · BHOPAL, INDIA</span><strong>AI Engineer &amp; Full Stack Developer</strong></div>
            <div className="portrait-stamp">✳</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-wrap" id="about">
          <div className="section-heading"><span className="section-kicker">01 / A LITTLE ABOUT ME</span><h2>Curious by nature.<br /><span>Builder by choice.</span></h2></div>
          <div className="about-copy"><p>I’m Ujjwal Kumar, an AI Engineer and Full Stack Developer passionate about building intelligent applications using Python, React, FastAPI, LangChain, and modern AI technologies. I specialize in developing AI-powered solutions, Retrieval-Augmented Generation (RAG) systems, intelligent chatbots, and scalable web applications.</p><p>I completed my <strong>B.Tech in Computer Science &amp; Engineering at SISTEC, affiliated with RGPV, in 2026.</strong></p><p>I completed Class XII (2022) and Class X (2020) at <strong>Kendriya Vidyalaya NTPC, Kahalgaon, Bhagalpur, Bihar.</strong></p><a className="text-link" href="/about/">Read my full profile <ArrowIcon /></a><div className="about-social-links"><a href="https://www.linkedin.com/in/ujjwalllkumar/" target="_blank" rel="me noreferrer">LinkedIn <ArrowIcon diagonal /></a><a href="https://github.com/ujjwalkr7449" target="_blank" rel="me noreferrer">GitHub <ArrowIcon diagonal /></a></div></div>
        </section>

        <section className="projects section-wrap" id="projects">
          <div className="section-topline"><div><span className="section-kicker">02 / SELECTED WORK</span><h2>Things I’ve <span>worked on.</span></h2></div><p>Some experiments, some real-world builds.<br />All made with a love for solving problems.</p></div>
          <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.number}>
            <ProjectVisual kind={project.visual} number={project.number} title={project.title} />
            <div className="project-info"><div className="project-title-row"><div><span className="project-eyebrow">{project.eyebrow}</span><h3>{project.title}</h3></div><span className="project-index">{project.number}</span></div>
              <div className="project-details"><div><span className="detail-label">THE PROBLEM</span><p>{project.problem}</p></div><div><span className="detail-label">THE APPROACH</span><p>{project.solution}</p></div></div>
              <div className="project-footer"><div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="project-links"><a href={projectPath(project)}>Project details <ArrowIcon /></a><a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowIcon diagonal /></a>}</div></div>
            </div>
          </article>)}</div>
        </section>

        <section className="experience section-wrap" id="experience">
          <div className="section-heading"><span className="section-kicker">03 / WORK EXPERIENCE</span><h2>Where I’ve<br /><span>worked.</span></h2></div>
          <div className="timeline"><article className="timeline-item"><span className="timeline-marker" /><div className="timeline-meta"><span>MAR 2026 – PRESENT</span><span>FULL TIME</span></div><div className="timeline-main"><h3>AI Full Stack Software Developer</h3><p className="timeline-company">tnpLab Private Limited</p><ul><li>Build RAG-based question answering and chatbot features with LangChain and vector search.</li><li>Develop full stack web applications with React and Python/FastAPI REST APIs.</li><li>Design database schemas and secure API endpoints with JWT authentication.</li><li>Manage code with Git and work with the team on feature delivery and bug fixes.</li></ul></div></article><article className="timeline-item"><span className="timeline-marker" /><div className="timeline-meta"><span>30 JUN – 30 AUG 2025</span><span>INTERNSHIP</span></div><div className="timeline-main"><h3>Software Engineer Intern</h3><p className="timeline-company">Yuga Yatra Retail (OPC) Private Limited</p><ul><li>Contributed to real project tasks with the engineering team during a two-month internship.</li><li>Wrote and tested Python and JavaScript, fixed bugs, and supported feature development.</li><li>Used Git in a task-based workflow and received an internship certificate of appreciation.</li></ul></div></article></div>
        </section>

        <section className="experience section-wrap" id="services">
          <div className="section-heading"><span className="section-kicker">04 / FREELANCE SERVICES</span><h2>From idea<br /><span>to product.</span></h2></div>
          <div className="service-list"><article className="service-item"><span className="service-index">01</span><div><h3>End-to-end AI products</h3><p>Build AI products with LLM features, retrieval augmented generation, LangChain, and vector search.</p></div><ArrowIcon diagonal /></article><article className="service-item"><span className="service-index">02</span><div><h3>Full stack web applications</h3><p>Build responsive React interfaces and Python/FastAPI backends with REST APIs and database integrations.</p></div><ArrowIcon diagonal /></article><article className="service-item"><span className="service-index">03</span><div><h3>Custom software and applications</h3><p>Take a software idea through implementation as a working application or web product.</p></div><ArrowIcon diagonal /></article></div>
        </section>

        <section className="skills section-wrap" id="skills">
          <div className="section-topline"><div><span className="section-kicker">05 / MY TOOLKIT</span><h2>Tools for the <span>job.</span></h2></div><p>A growing toolkit for building<br />thoughtful, useful software.</p></div>
          <div className="skills-grid">{skillGroups.map((group, index) => <article className="skill-group" key={group.label}><span className="skill-number">0{index + 1}</span><h3>{group.label}</h3><div>{group.items.map((item) => <span className={item === 'Details not provided' ? 'skill-pill skill-placeholder' : 'skill-pill'} key={item}>{item}</span>)}</div></article>)}</div>
        </section>

        <section className="contact section-wrap" id="contact"><div className="contact-kicker"><span className="status-dot" /> 06 / GET IN TOUCH</div><div className="contact-content"><h2>Have a good<br />one in <span>mind?</span></h2><div className="contact-right"><p>Have a project, an idea, or just want to say hi? My inbox is open.</p><a className="email-link" href="mailto:ujjwalkr7449@gmail.com">ujjwalkr7449@gmail.com <ArrowIcon diagonal /></a><a className="contact-phone" href="tel:+917979760802">+91 79797 60802 <ArrowIcon /></a><div className="social-links"><a href="https://github.com/ujjwalkr7449" target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a><a href="https://www.linkedin.com/in/ujjwalllkumar/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a><a href="https://www.youtube.com/@ujjwal207" target="_blank" rel="noreferrer">YouTube <ArrowIcon diagonal /></a></div></div></div></section>
      </main>
      <footer className="site-footer"><a className="wordmark" href="#home"><span className="wordmark-mark">u.</span><span>ujjwal kumar</span></a><span>BUILT WITH CURIOSITY · 2026</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  )
}

export default App
