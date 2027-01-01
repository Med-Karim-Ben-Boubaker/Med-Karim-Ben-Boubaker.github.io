import { withBasePath } from '../site-url'
import ckeeperImage from '../assets/projects/ckeeper-cover.webp'
import embeddedSpeechImage from '../assets/projects/embedded-speech-inference.webp'
import gptImage from '../assets/projects/gpt-2-loss-train.webp'
import ieeeInsatEurobotImage from '../assets/projects/ieee-insat-eurobot-2024.webp'
import localumeImage from '../assets/projects/localume.webp'
import oncologyImage from '../assets/projects/oncology-system.webp'
import rerailImage from '../assets/projects/rerail-rails-status.webp'

// `drawing` is a key of project-drawings.js. A picture with a `label` gets a
// link that opens it full screen; without one it is not shown.
const projects = [
  {
    period: 'Sep 2025 — Dec 2025',
    title: 'GPT-2 from Scratch',
    drawing: 'attention',
    description: 'I wanted to understand LLMs from the inside, so I built one in PyTorch, with the tokenizer, the pretraining and the instruction fine-tuning. It has only 35M parameters. It speaks fluent English, but it thinks that France is in Germany.',
    meta: ['Deep learning', 'PyTorch', 'LLMs'],
    technologies: [
      { name: 'Python', icon: 'python' },
      { name: 'PyTorch', icon: 'pytorch' },
      { name: 'Hugging Face', icon: 'huggingFace' },
    ],
    media: [{ label: 'See the training curve', src: gptImage, width: 800, height: 290, alt: 'GPT-2 from Scratch project preview' }],
    links: [
      { label: 'Read the GPT-2 build log', kind: 'url', href: withBasePath('/blog/gpt-from-scratch/'), internal: true },
      { label: 'View source on GitHub', kind: 'github', href: 'https://github.com/Med-Karim-Ben-Boubaker/gpt-2-from-scratch' },
    ],
  },
  {
    period: 'May 2025 — Oct 2025',
    title: 'Ckeeper',
    drawing: 'incident',
    description: 'A startup that I co-founded, with an AI agent for DevOps. You describe the task in plain language, and the agent makes a plan and runs it on your cloud, or looks for the cause when something breaks. We finished in the top five of 30 teams in the OSTX Bootcamp.',
    meta: ['DevOps', 'Startup', 'Entrepreneurship'],
    technologies: [
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Qdrant', icon: 'qdrant' },
      { name: 'LangGraph', icon: 'langgraph' },
      { name: 'Google Cloud Platform', icon: 'googleCloud' },
      { name: 'Terraform', icon: 'terraform' },
    ],
    media: [{ src: ckeeperImage, width: 800, height: 450, alt: 'Ckeeper Agentic DevOps Platform project preview' }],
    links: [
      { label: 'View the Ckeeper presentation', kind: 'pdf', href: 'https://www.linkedin.com/in/mohamed-karim-ben-boubaker/overlay/Project/1153334096/treasury/?profileId=ACoAADG7jRwBxfizq2Kx102TECyWMpmBnNDgrkM' },
      { label: 'View source on GitHub', kind: 'github', href: 'https://github.com/ckeeper-io/devops-agent' },
      { label: 'Read the startup announcement', kind: 'url', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7368667819904851968/' },
    ],
  },
  {
    period: 'Mar 2025 — Jun 2025',
    title: 'Q&A for cancer patients',
    drawing: 'sources',
    description: 'Cancer patients have questions about their therapy outside the consultation too. We worked with the Tunisian Oncology Association on an assistant for them, and its answers are based on documents, not only on what the model remembers.',
    meta: ['RAG', 'Vector databases', 'Chatbot'],
    technologies: [
      { name: 'Python', icon: 'python' },
      { name: 'FastAPI', icon: 'fastapi' },
    ],
    media: [{ label: 'See the system diagram', src: oncologyImage, width: 800, height: 462, alt: 'Personalized oncology education Q&A system project preview' }],
    links: [
      { label: 'Read the project report', kind: 'pdf', href: 'https://www.linkedin.com/in/mohamed-karim-ben-boubaker/overlay/Project/751279696/treasury/?profileId=ACoAADG7jRwBxfizq2Kx102TECyWMpmBnNDgrkM' },
      { label: 'View source on GitHub', kind: 'github', href: 'https://github.com/PFA2025/Cancer-QA-System' },
    ],
  },
  {
    period: 'Dec 2024 — Jan 2025',
    title: 'Localume',
    drawing: 'nearest',
    description: 'A desktop app that searches your documents by meaning, so you don’t need the exact words. It watches your folders and updates the index by itself when a file changes.',
    meta: ['Vector databases', 'Watchdogs', 'Semantic search'],
    technologies: [
      { name: 'Python', icon: 'python' },
    ],
    media: [{ src: localumeImage, width: 800, height: 445, alt: 'Localume semantic document search project preview' }],
    links: [
      { label: 'View the Localume project page', kind: 'url', href: 'https://www.linkedin.com/in/mohamed-karim-ben-boubaker/overlay/Project/1390468996/treasury/?profileId=ACoAADG7jRwBxfizq2Kx102TECyWMpmBnNDgrkM' },
      { label: 'View source on GitHub', kind: 'github', href: 'https://github.com/Med-Karim-Ben-Boubaker/localume' },
    ],
  },
  {
    period: 'Oct 2024 — Nov 2024',
    title: 'Rerail',
    drawing: 'rails',
    description: 'A hackathon project that finds defects on railway tracks in images. We used YOLO models that run locally, and we finished second out of 17 teams at Hack for Good 3.0.',
    meta: ['Computer vision', 'YOLO', 'Data annotation'],
    technologies: [
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'TensorFlow', icon: 'tensorflow' },
      { name: 'YOLO', icon: 'yolo' },
    ],
    media: [{ label: 'See the rail map', src: rerailImage, width: 800, height: 449, alt: 'Rerail railway track inspection project preview' }],
    links: [
      { label: 'View the Rerail project page', kind: 'url', href: 'https://www.linkedin.com/in/mohamed-karim-ben-boubaker/overlay/Project/1157063098/treasury/?profileId=ACoAADG7jRwBxfizq2Kx102TECyWMpmBnNDgrkM' },
      { label: 'View all Rerail media', kind: 'url', href: 'https://www.linkedin.com/in/mohamed-karim-ben-boubaker/overlay/Project/1157063098/image-list/?profileId=ACoAADG7jRwBxfizq2Kx102TECyWMpmBnNDgrkM' },
    ],
  },
  {
    period: 'Jul 2024 — Sep 2024',
    title: 'Speech recognition on a microcontroller',
    drawing: 'speech',
    description: 'My internship project at ACTIA. It recognizes “yes” and “no”, and everything else is noise. That sounds easy, but the board has only 112 KB of RAM, and everything runs on it.',
    meta: ['Speech recognition', 'CNNs', 'Embedded systems'],
    technologies: [
      { name: 'TensorFlow', icon: 'tensorflow' },
      { name: 'C++', icon: 'cpp' },
    ],
    media: [{ label: 'See a recognized “no”', src: embeddedSpeechImage, width: 800, height: 413, alt: 'Embedded speech recognition project preview' }],
    links: [
      { label: 'View source on GitHub', kind: 'github', href: 'https://github.com/Med-Karim-Ben-Boubaker/Embedded-Speech-Recognition-STM32F407' },
      { label: 'View the embedded speech presentation', kind: 'pdf', href: 'https://www.linkedin.com/in/mohamed-karim-ben-boubaker/overlay/Project/1929811109/treasury/?profileId=ACoAADG7jRwBxfizq2Kx102TECyWMpmBnNDgrkM' },
    ],
  },
  {
    period: 'Sep 2023 — Jul 2024',
    title: 'Autonomous robot',
    drawing: 'route',
    description: 'We built this robot in the IEEE robotics chapter at INSAT, and it qualified for Eurobot 2024. I led the core software, the part that decides where the robot goes and what it does next.',
    meta: ['Autonomous robotics', 'Algorithm design', 'Embedded systems'],
    technologies: [
      { name: 'ROS1', icon: 'ros' },
      { name: 'Ubuntu', icon: 'ubuntu' },
      { name: 'Python', icon: 'python' },
      { name: 'Raspberry Pi', icon: 'raspberryPi' },
      { name: 'Bash', icon: 'bash' },
    ],
    media: [{ label: 'See the robot', src: ieeeInsatEurobotImage, width: 800, height: 445, alt: 'IEEE INSAT autonomous Eurobot project preview' }],
  },
]

export default projects
