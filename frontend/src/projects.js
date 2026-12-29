export const projects = [
  {
    slug: 'ai-pdf-chatbot',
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
    slug: 'ai-snapshort',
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
    slug: 'ai-ecommerce-platform',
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
    slug: 'virtual-herbal-garden',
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

export function projectPath(project) {
  return `/projects/${project.slug}/`
}

export function projectFromPath(pathname) {
  return projects.find((project) => pathname.replace(/\/?$/, '/') === projectPath(project))
}
