import { formatDuration, formatPeriod } from './dates'

// `highlights` and `technologies` are optional.
// `result` is the one line shown first; it must match a highlight or the description.
// Dates are year-months; `end: null` means Present (resolved at build time).
const entries = [
  {
    start: '2026-09',
    end: null,
    title: 'AI Founding Engineer',
    organization: 'Kibaudi',
    location: 'Augsburg, Germany',
    description: 'Working on Lexi, which gives AI assistants like Claude and ChatGPT access to federal and Bavarian building law and municipal statutes, down to the single sentence.',
    result: 'I work on Lexi. It lets assistants like Claude and ChatGPT look up federal and Bavarian building law, down to the single sentence.',
    meta: ['Building law', 'AI agents', 'Knowledge engineering'],
  },
  {
    start: '2026-03',
    end: '2026-09',
    title: 'AI Research Intern',
    organization: 'Hochschule Offenburg & Hahn-Schickard',
    location: 'Offenburg, Germany',
    description: 'The idea is that every probability is based on evidence from the medical literature, and not only on what the model says.',
    highlights: [
      'Built the agent with PydanticAI. It searches the literature, reasons over what it finds, and returns probabilities that are checked before they are used.',
      'Designed a tree structure for the large probability tables, so the LLM is asked 79.4% less often on average.',
      'Built an evaluation runtime that compares models and versions of the agent in parallel, with tracing and metrics.',
    ],
    result: 'Clinical Bayesian networks need a lot of probabilities, so I built an agent that looks for them in medical papers, with 79.4% fewer LLM calls on average.',
    meta: ['Healthcare', 'Bayesian networks', 'Agent evaluation'],
    technologies: [
      { name: 'Python', icon: 'python' },
      { name: 'PydanticAI', icon: 'pydanticai' },
      { name: 'Qdrant', icon: 'qdrant' },
      { name: 'OpenRouter', icon: 'openrouter' },
    ],
  },
  {
    start: '2025-11',
    end: '2026-03',
    title: 'AI Engineer',
    organization: 'GreenEarthX',
    employmentType: 'Part-time',
    location: 'Palo Alto, CA (remote)',
    description: 'The rules are about renewable energy, and they change and refer to each other a lot, so the structure was as important as the agent.',
    highlights: [
      'Built the agent with LangGraph and RAG, and tested it on 100 scenarios validated by experts, where it reached 88% accuracy.',
      'Modeled the regulations as a graph in Neo4j, with their amendments, citations and the links between documents.',
      'Deployed the services on AWS ECS, with Langfuse to follow what the LLM does in production and how many tokens it uses.',
    ],
    result: 'I built an agent that checks compliance with EU energy rules. We tested it on 100 scenarios, and it was right in 88 of them.',
    meta: ['Regulatory compliance', 'Knowledge graphs', 'Agent infrastructure'],
    technologies: [
      { name: 'Python', icon: 'python' },
      { name: 'LangChain', icon: 'langchain' },
      { name: 'LangGraph', icon: 'langgraph' },
      { name: 'Neo4j', icon: 'neo4j' },
      { name: 'AWS', icon: 'aws' },
      { name: 'Langfuse', icon: 'langfuse' },
    ],
  },
  {
    start: '2025-06',
    end: '2025-11',
    title: 'AI Engineer',
    organization: 'Oratio Technologies',
    employmentType: 'Part-time',
    location: 'Tunis, Tunisia',
    description: 'I worked on the whole path of a legal document, from the ingestion to the answer.',
    highlights: [
      'Brought the time to first token from 15s to 5s on average, by running the slow steps concurrently and sharing the database connections.',
      'Built the pipeline on Azure that keeps more than 30,000 legal documents in sync between MongoDB and a graph in Cosmos DB.',
      'Added an evaluation with synthetic questions and an LLM as a judge to CI/CD, so we see when the answers get worse before we deploy.',
    ],
    result: 'The legal assistant needed 15 seconds on average before its first word, and I brought that down to 5.',
    meta: ['Legal chatbot', 'RAG performance', 'Document processing'],
    technologies: [
      { name: 'Python', icon: 'python' },
      { name: 'Azure' },
      { name: 'Terraform', icon: 'terraform' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'RAGAS' },
    ],
  },
  {
    start: '2024-06',
    end: '2024-09',
    title: 'ML Engineering Intern',
    organization: 'ACTIA Engineering Services',
    location: 'Ariana, Tunisia',
    description: 'I trained a speech recognition model that is small enough for a microcontroller, for use in cars.',
    highlights: [
      'Designed and trained a CNN in TensorFlow that recognizes speech commands, and optimized it for low latency.',
    ],
    meta: ['Embedded ML', 'Automotive systems', 'Low-latency inference'],
    technologies: [
      { name: 'Python', icon: 'python' },
      { name: 'C/C++', icon: 'cpp' },
      { name: 'TensorFlow', icon: 'tensorflow' },
    ],
  },
  {
    start: '2023-09',
    end: '2024-07',
    title: 'Software Developer',
    organization: 'IEEE INSAT Robotics and Automation Society Chapter',
    employmentType: 'Part-time',
    location: 'Tunis, Tunisia (on-site)',
    description: 'I led the core software of our autonomous robot, and we qualified for Eurobot 2024 in France.',
    highlights: [
      'Wrote the path planning, which combines LiDAR, camera and odometry data.',
      'Wrote the scheduler that picks the next task by distance and available resources.',
      'Designed the ROS system that connects the sensors, the navigation and the scheduler.',
      'Connected the Raspberry Pi 4 and the STM32F407 over CAN bus.',
    ],
    meta: ['Autonomous robotics', 'ROS', 'Embedded systems'],
    technologies: [
      { name: 'ROS1', icon: 'ros' },
      { name: 'Ubuntu', icon: 'ubuntu' },
      { name: 'Python', icon: 'python' },
      { name: 'Raspberry Pi', icon: 'raspberryPi' },
      { name: 'Bash', icon: 'bash' },
    ],
  },
]

const experienceEntries = entries.map(({ start, end, ...entry }) => ({
  ...entry,
  current: !end,
  period: formatPeriod(start, end),
  duration: formatDuration(start, end),
}))

export default experienceEntries
