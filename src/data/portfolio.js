// All site content lives here. Edit this file to update the portfolio.
// Images: `name` is the file name in public/images WITHOUT extension.
// `ext` is only a hint for which format to try first; <SafeImage /> falls back
// through .png, .jpg, .jpeg and .webp, then shows a placeholder if none exist.
import { Aperture, Braces, BrainCircuit, Database, Wrench } from 'lucide-react';
import { asset } from '../lib/asset.js';

export const profile = {
  name: 'Santhosh Kumar M S',
  initials: 'SK',
  roles: ['AI/ML Engineer', 'Data Scientist', 'Data Engineer', 'Software Development Engineer (SDE)'],
  intro:
    'I build production-grade AI/ML systems, computer vision pipelines and full-stack web apps, from edge-to-cloud crop pathology to real-time meeting intelligence.',
  bio: 'Integrated M.Sc. Data Science student at Thiagarajar College of Engineering (TCE) with hands-on experience building production-grade AI/ML systems, computer vision pipelines, and scalable full-stack web applications. Passionate about translating deep learning and LLM research into practical, low-latency software—from edge-to-cloud agricultural pathology platforms to real-time meeting intelligence tools. Actively seeking a 6-month full-time internship (December 2026 – May 2027) in AI/ML, Data Science, Data Engineering, or SDE roles.',
  availability: 'Open to a 6-month internship, Dec 2026 – May 2027',
  email: 'santhoshsasikumar18@gmail.com',
  phone: '+91 6379692696',
  phoneHref: 'tel:+916379692696',
  github: 'https://github.com/santhoshkumarMS05',
  linkedin: 'https://www.linkedin.com/in/santhosh-kumar-ms/',
  resumeUrl: asset('Santhosh_Resume.pdf'),
  heroImage: {
    name: 'hero_1',
    ext: 'jpg',
    alt: 'Santhosh Kumar M S standing on a hillside',
    // Position of the "detection box" drawn around the subject, as % of the photo.
    // Adjust if you replace the photo; set to null to hide the box.
    subjectBox: { top: '15%', left: '30%', width: '40%', height: '80%' },
    subjectLabel: 'AI/ML engineer 0.99',
  },
  badge: {
    period: '2024–Present',
    title: 'Department Placement Representative (AMCS, TCE)',
  },
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const quickFacts = [
  { label: 'Studying', value: 'Integrated M.Sc. Data Science, TCE (2022 – 2027)' },
  { label: 'Looking for', value: '6-month full-time internship, December 2026 – May 2027' },
  { label: 'Roles', value: 'AI/ML, Data Science, Data Engineering, SDE' },
];

export const focusAreas = [
  {
    icon: Aperture,
    title: 'Deep learning & computer vision',
    text: 'Training and deploying ConvNeXt and MobileNetV3 classifiers, ONNX inference in the browser, OpenCV image pipelines, and Grad-CAM so users can see what a model looked at.',
    projects: ['agrolens', 'agriscan', 'visionexa'],
  },
  {
    icon: BrainCircuit,
    title: 'LLM & generative AI',
    text: 'Low-latency LLM agents on Groq and Amazon Bedrock that turn raw input into summaries, action items, growth-stage analysis and trilingual voice answers.',
    projects: ['agrolens', 'meeting-assistant'],
  },
  {
    icon: Database,
    title: 'Full-stack & data',
    text: 'React front ends on Flask REST APIs with JWT auth, backed by PostgreSQL, MongoDB or SQLite, with history, reports and retraining data kept in sync.',
    projects: ['agrolens', 'visionexa', 'meeting-assistant', 'agriscan'],
  },
];

export const skills = [
  { title: 'Programming & Query Languages', icon: Braces, items: ['Java (DSA)', 'Python', 'SQL'] },
  {
    title: 'AI / ML & Computer Vision',
    icon: Aperture,
    items: ['PyTorch', 'MobileNetV3', 'ConvNeXt', 'ONNX Runtime', 'OpenAI CLIP', 'OpenCV', 'Pillow (PIL)', 'Grad-CAM', 'Pandas', 'NumPy'],
  },
  {
    title: 'LLM & Generative AI',
    icon: BrainCircuit,
    items: ['Groq Cloud LPU (LLaMA 3.3, Mixtral)', 'Amazon Bedrock (Nova Lite)', 'Multimodal & Trilingual Voice Pipelines'],
  },
  {
    title: 'Full-Stack & Databases',
    icon: Database,
    items: ['React', 'Flask', 'REST APIs', 'JWT Authentication', 'PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
  },
  { title: 'Tools', icon: Wrench, items: ['Git', 'GitHub'] },
];

export const projects = [
  {
    id: 'agrolens',
    name: 'AgroLens',
    subtitle: 'Edge-to-Cloud AI Agricultural Pathology Platform',
    tagline: 'Offline-first plant disease diagnosis that escalates to cloud models when the on-device model is unsure.',
    github: 'https://github.com/santhoshkumarMS05/Agrolens',
    stack: ['React', 'Flask', 'PyTorch', 'ConvNeXt-Tiny', 'ONNX Runtime', 'OpenAI CLIP', 'Amazon Bedrock', 'Groq LPU', 'PostgreSQL'],
    highlights: [
      'Engineered a 4-tier Edge-to-Cloud hybrid PWA enabling offline-first plant disease diagnostics across 30 classes via quantized browser-based ConvNeXt-Tiny ONNX inference.',
      'Integrated OpenAI CLIP (ViT-B/32) zero-shot botanical validation and escalated low-confidence (<80%) scans to Amazon Bedrock Nova Lite for growth-stage phenology.',
      'Built a trilingual voice-assisted Crop Doctor (English, Tamil, Hindi) powered by Groq LPU, Grad-CAM explainability heatmaps, district outbreak geofencing, and a continuous learning retraining loop.',
    ],
    images: [
      { name: 'architecture_diagram_agrolens', ext: 'jpg', caption: '4-tier edge-to-cloud architecture', fit: 'contain' },
      { name: 'gradcam_treatment_advisory_agrolens', ext: 'png', caption: 'Grad-CAM heatmap with treatment advisory', fit: 'cover', position: '50% 30%' },
      { name: 'app_crop_selector_agrolens', ext: 'png', caption: 'Crop selection screen with language switch', fit: 'cover' },
    ],
  },
  {
    id: 'visionexa',
    name: 'Visionexa AI',
    subtitle: 'Subject-Preserving Image Enhancement Platform',
    tagline: 'Restores, denoises and upscales photos while keeping the subject looking natural.',
    github: 'https://github.com/santhoshkumarMS05/image_enhancer',
    stack: ['React', 'Flask', 'Python', 'OpenCV', 'Pillow', 'NumPy', 'PostgreSQL', 'JWT'],
    highlights: [
      'Built a full-stack computer vision image restoration platform featuring JWT authentication, PostgreSQL metadata persistence, and multi-mode enhancement (Natural, Balanced, Strong).',
      'Designed a region-aware masking pipeline using OpenCV and Pillow that separates foreground subjects from backgrounds for natural subject smoothing, denoising, face-aware enhancement, contrast tuning, and 2x upscaling.',
      'Added automated image quality diagnostics analyzing blur, noise, resolution, exposure histograms, and brightness before and after processing.',
    ],
    images: [
      { name: 'visionexa_1', ext: 'webp', caption: 'Landing page with before-and-after preview', fit: 'cover' },
      { name: 'visionexa_2', ext: 'webp', caption: 'Before-and-after comparison slider', fit: 'cover' },
      { name: 'visionexa_3', ext: 'webp', caption: 'Enhanced image history', fit: 'cover' },
    ],
  },
  {
    id: 'meeting-assistant',
    name: 'AI-Powered Meeting Assistant',
    subtitle: 'Meeting Intelligence Platform',
    tagline: 'Turns raw meeting conversations into summaries, action items and decisions.',
    github: 'https://github.com/santhoshkumarMS05/ai_meeting_project',
    stack: ['React', 'Flask', 'Python', 'Groq LPU', 'MongoDB', 'SQLite', 'JWT'],
    highlights: [
      'Developed an end-to-end meeting intelligence platform supporting live meeting capture, transcript ingestion, multi-speaker identification, and JWT-secured user workflows.',
      'Integrated modular Groq LLM agents to automatically extract structured summaries, action items, task dependencies, and key decisions from raw conversations.',
      'Automated polished PDF report generation and direct email dispatch alongside searchable historical meeting logs.',
    ],
    images: [{ name: 'architecture_diagram_ai_assistant', ext: 'webp', caption: 'System architecture', fit: 'contain' }],
  },
  {
    id: 'agriscan',
    name: 'AgriScan Pro',
    subtitle: 'Deep Learning Crop Disease Detection System',
    tagline: 'Classifies rice, tomato and corn leaf diseases and shows where the model looked.',
    github: 'https://github.com/santhoshkumarMS05/Crop_disease_prediction',
    stack: ['React', 'Flask', 'PyTorch', 'MobileNetV3-Large', 'Grad-CAM', 'JWT'],
    highlights: [
      'Built a deep learning plant pathology web application using PyTorch and MobileNetV3-Large to classify 9 disease classes across Rice, Tomato, and Corn crops.',
      'Delivered Top-3 disease predictions with confidence scores, Grad-CAM visual attention heatmaps for model interpretability, and tailored prevention/fertilizer guidance.',
      'Implemented single and batch leaf image uploads with JWT authentication and persistent per-user diagnostic history.',
    ],
    images: [{ name: 'architecture_diagram_crop_disease', ext: 'webp', caption: 'System architecture', fit: 'contain' }],
  },
];

export const achievements = [
  {
    id: 'conversight',
    award: '2nd Prize',
    kind: 'trophy',
    event: 'ConverSight BI Hackathon',
    date: 'Nov 2026',
    description:
      'Audited multi-table enterprise datasets, resolved schema relationships, and engineered an interactive business intelligence analytics dashboard under competitive time constraints.',
    images: [{ name: 'conversight_1', ext: 'jpg', caption: 'Prize presentation at the ConverSight BI Hackathon', position: '50% 40%' }],
  },
  {
    id: 'honeywell',
    award: 'Top 10 Finalist',
    kind: 'medal',
    event: 'Honeywell 24-Hour Hackathon',
    date: 'Mar 2025',
    description:
      'Architected and prototyped a working end-to-end technical solution within a 24-hour sprint, placing in the Top 10 teams.',
    images: [
      { name: 'honeywell_1', ext: 'jpeg', caption: 'Top 10 finalist teams at the Honeywell Hackathon' },
      { name: 'honeywell_2', ext: 'jpeg', caption: 'Building the prototype during the 24-hour sprint' },
    ],
  },
];

export const leadership = {
  role: 'Placement Representative',
  period: '2024 – Present',
  org: 'Department of Applied Mathematics and Computational Science (AMCS), Thiagarajar College of Engineering',
  description:
    'Serving as the Student Placement Representative for the Department of Applied Mathematics and Computational Science (AMCS) at Thiagarajar College of Engineering, coordinating recruitment drives and industry outreach.',
};

export const education = [
  {
    period: '2022 – 2027',
    title: 'Integrated M.Sc. in Data Science',
    school: 'Thiagarajar College of Engineering, Madurai',
    score: 'CGPA 8.25 / 10',
    current: true,
  },
  {
    period: '2022',
    title: 'Higher Secondary Education (Class XII)',
    school: 'Thiagarajar Model Higher Secondary School, Madurai',
    score: '92.50%',
  },
  {
    period: '2020',
    title: 'Secondary Education (Class X)',
    school: 'Thiagarajar Model Higher Secondary School, Madurai',
    score: '87.20%',
  },
];
