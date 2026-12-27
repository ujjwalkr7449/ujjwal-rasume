import './App.css'

const projects = [
  {
    number: '01',
    title: 'AI PDF Chatbot',
    eyebrow: 'Retrieval augmented generation',
    problem: 'Finding specific information across uploaded PDFs can be time-consuming.',
    solution: 'Retrieves relevant passages with Sentence Transformers and FAISS, then answers questions using a RAG chatbot.',
    stack: ['Python', 'FastAPI', 'LangChain', 'FAISS', 'Sentence Transformers', 'Groq API', 'Streamlit'],
    github: 'https://github.com/ujjwalkr7449/rag-document-chatbot',
    demo: 'https://documentsanalyers.streamlit.app/',
    visual: 'document',
  },
  {
    number: '02',
    title: 'AI-SnapShort',
    eyebrow: 'AI study notes assistant',
    problem: 'Turning topic images into concise study material can take extra effort.',
    solution: 'Creates short notes from topic images and answers follow-up questions.',
    stack: ['React', 'FastAPI', 'LangChain', 'Groq API'],
    github: 'https://github.com/ujjwalkr7449/image_rag',
    demo: 'https://snapstudy-frontend-ujjwal7449.vercel.app/',
    visual: 'notes',
  },
  {
    number: '03',
    title: 'AI-Powered E-Commerce Platform',
    eyebrow: 'AI shopping experience',
    problem: 'Small clothing retailers need product and order tools alongside customer discovery.',
    solution: 'A full stack store with product and order management, JWT-protected APIs, and a Hugging Face search chatbot.',
    stack: ['React', 'FastAPI', 'SQLAlchemy', 'MySQL', 'JWT', 'Hugging Face'],
    github: 'https://github.com/ujjwalkr7449/ira-ai-stylist',
    visual: 'commerce',
  },
  {
    number: '04',
    title: 'Virtual Herbal Garden',
    eyebrow: 'Digital plant discovery',
    problem: 'Plant information and learning tools can be spread across different places.',
    solution: 'A plant information site with login, search, notes, 3D models, and a chatbot.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/ujjwalkr7449/Aushadi_veda',
    demo: 'https://aushadiveda.netlify.app/',
    visual: 'garden',
  },
]

const skillGroups = [
  { label: 'AI', items: ['LLM applications', 'RAG', 'Prompt engineering', 'Embeddings', 'Semantic search', 'FAISS', 'LangChain', 'LangGraph', 'CrewAI', 'AutoGen (familiar)', 'LlamaIndex (familiar)', 'Hugging Face', 'OpenAI API', 'Groq API', 'AWS Bedrock (familiar)', 'Guardrails', 'Human-in-the-Loop'] },
  { label: 'Backend', items: ['Python', 'FastAPI', 'REST APIs', 'JWT', 'SQLAlchemy', 'Node.js', 'Express.js'] },
  { label: 'Frontend', items: ['React.js', 'Streamlit'] },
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
            <h1>Ujjwal Kumar<br /><span>AI Engineer.</span></h1>
            <p className="hero-name"><strong>AI Engineer &amp; Freelance Full Stack Developer</strong> · B.Tech CSE, SISTEC (RGPV), Bhopal · 2026.</p>
            <p className="hero-description">I build end-to-end AI products, software, and web applications with React, Python/FastAPI, RAG, LangChain, and vector search.</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">View Projects <ArrowIcon /></a><a className="button button-secondary" href="/resume.pdf" download>Download Resume <ArrowIcon diagonal /></a></div>
            <div className="hero-note"><span className="note-line" /> Python · React · FastAPI · RAG</div>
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
          <div className="about-copy"><p>I completed my <strong>B.Tech in Computer Science &amp; Engineering at SISTEC, affiliated with RGPV, in 2026.</strong></p><p>I completed Class XII (2022) and Class X (2020) at <strong>Kendriya Vidyalaya NTPC, Kahalgaon, Bhagalpur, Bihar.</strong></p><p>I build <strong>end-to-end AI products and full stack applications</strong>, with a focus on RAG, LangChain, vector search, React, and FastAPI.</p><a className="text-link" href="#services">Explore freelance services <ArrowIcon diagonal /></a><div className="about-social-links"><a href="https://www.linkedin.com/in/ujjwalllkumar/" target="_blank" rel="me noreferrer">LinkedIn <ArrowIcon diagonal /></a><a href="https://github.com/ujjwalkr7449" target="_blank" rel="me noreferrer">GitHub <ArrowIcon diagonal /></a></div></div>
        </section>

        <section className="projects section-wrap" id="projects">
          <div className="section-topline"><div><span className="section-kicker">02 / SELECTED WORK</span><h2>Things I’ve <span>worked on.</span></h2></div><p>Some experiments, some real-world builds.<br />All made with a love for solving problems.</p></div>
          <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.number}>
            <ProjectVisual kind={project.visual} number={project.number} title={project.title} />
            <div className="project-info"><div className="project-title-row"><div><span className="project-eyebrow">{project.eyebrow}</span><h3>{project.title}</h3></div><span className="project-index">{project.number}</span></div>
              <div className="project-details"><div><span className="detail-label">THE PROBLEM</span><p>{project.problem}</p></div><div><span className="detail-label">THE APPROACH</span><p>{project.solution}</p></div></div>
              <div className="project-footer"><div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="project-links"><a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowIcon diagonal /></a>}</div></div>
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
