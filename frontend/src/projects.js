export const projects = [
  {
    slug: 'ai-pdf-chatbot',
    number: '01',
    title: 'AI PDF Chatbot',
    eyebrow: 'Retrieval augmented generation',
    description: 'A RAG chatbot by Ujjwal Kumar that answers questions about uploaded PDFs using Sentence Transformers, FAISS, and LangChain.',
    implementation: [
      'Accept uploaded PDFs and use retrieval augmented generation to answer questions about their contents.',
      'Create document embeddings with Sentence Transformers and store them in FAISS for semantic search.',
      'Use Python, FastAPI, LangChain, Groq API, and Streamlit in the project stack.',
    ],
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
    description: 'AI-SnapShort creates study notes from topic images and answers follow-up questions, using React, FastAPI, LangChain, and Groq API.',
    implementation: [
      'Create concise study notes from topic images.',
      'Support follow-up questions about the study material.',
      'Build the application with React, FastAPI, LangChain, and Groq API.',
    ],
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
    description: 'A full stack clothing retail platform with product and order management, JWT-protected APIs, MySQL, and a Hugging Face search chatbot.',
    implementation: [
      'Provide product and order management for small clothing retailers.',
      'Design the MySQL schema with SQLAlchemy and protect API endpoints with JWT authentication.',
      'Add a search chatbot using Hugging Face models to help customers find products.',
    ],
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
    description: 'A virtual herbal garden by Ujjwal Kumar with plant information, login, search, notes, 3D models, and a chatbot.',
    implementation: [
      'Present plant information with search and notes.',
      'Include login, 3D models, and a chatbot in the web application.',
      'Use React, Node.js, Express.js, and MongoDB for the project.',
    ],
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
