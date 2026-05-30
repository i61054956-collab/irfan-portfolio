import { Skill, Project, TimelineEvent, SocialLink } from "./types";

export const PERSONAL_INFO = {
  name: "IRFAN",
  title: "Student • Web Developer • AI Platform Expert",
  tagline: "Custom Web Solutions Powered by Advanced AI Platforms",
  description: "Computer Science student specialized in crafting modern responsive digital interfaces and integrating intelligent AI endpoints. I master tools directly through practical execution rather than courses, delivering customized designs matching my clients' precise requirements.",
  aboutDetailed: [
    "I am a Computer Science student focused on the convergence of modern web interfaces and practical AI integrations. I don't possess conventional certificates. Instead, I built my entire capability matrix hands-on by thoroughly mastering OpenAI platforms, Gemini, and advanced Prompt Engineering workflows through trial, failure, and direct execution.",
    "If you want to know more about me, my experience, or how I can help bring your ideas to life, you can contact me directly at 7010200933.",
    "I am ready to develop more dynamic web projects based entirely on my clients' customized needs. My pricing and project charges are flexible and will be calculated precisely according to your custom desires and complexity criteria."
  ],
  stats: [
    { label: "Completed Platforms", value: "1 Live" },
    { label: "AI Platforms Mastered", value: "All OpenAI & Gemini" },
    { label: "Direct Phone Link", value: "7010200933" },
    { label: "Service Mode", value: "Client Tailored" },
  ]
};

export const SKILLS: Skill[] = [
  {
    name: "Web Development",
    category: "Frontend Design",
    percentage: 95,
    iconName: "Code2",
    description: "Building responsive, modern React + TypeScript single page applications using Tailwind CSS and high-fidelity transitions."
  },
  {
    name: "Python Automation",
    category: "System Logic",
    percentage: 85,
    iconName: "FileJson",
    description: "Developing custom automation scripts, lightweight scraping workflows, and basic dataset handling using pure Python logic."
  },
  {
    name: "AI Platform Integration",
    category: "Intelligent APIs",
    percentage: 92,
    iconName: "Cpu",
    description: "Harnessing the full power of OpenAI platforms and Gemini APIs for conversational context, prompt chaining, and text models."
  },
  {
    name: "UI Design",
    category: "Visual Layout",
    percentage: 90,
    iconName: "Compass",
    description: "Structuring clean premium layouts using spacious modern margins, high-contrast typography, and intuitive responsive navigation templates."
  },
  {
    name: "Problem Solving",
    category: "Practical Logic",
    percentage: 88,
    iconName: "Layers",
    description: "Breaking down custom client requests into modular components, finding efficient pathways, and debugging system parameters hands-on."
  },
  {
    name: "Client Customized Solutions",
    category: "Flexible Engineering",
    percentage: 95,
    iconName: "Sparkles",
    description: "Designing features tailored entirely to client budgets and design specifics, adapting charges flexibly to match client desires."
  }
];

export const PROJECTS: Project[] = [
  {
    id: "teenz-wearz",
    title: "Teenz Wearz Website",
    subtitle: "Active ECommerce Platform",
    description: "A luxury lifestyle and streetwear fashion website featuring modern high-contrast user interfaces, interactive product components, adaptive filters, and micro-animations. Developed as a live client showcase.",
    tags: ["React", "Tailwind CSS", "Motion", "Live Deployment"],
    imageSrc: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200",
    projectUrl: "https://teenzwearz.onrender.com/",
    githubUrl: "https://github.com",
    stats: [
      { label: "Production Link", value: "teenzwearz.onrender.com" },
      { label: "Visual Style", value: "Minimal Luxury" },
      { label: "Target Status", value: "Functional Live" }
    ],
    isFeatured: true
  },
  {
    id: "future-ai",
    title: "Future AI Projects",
    subtitle: "Intelligent Workspaces",
    description: "Highly customized smart integration concept modules using advanced model prompts, instant natural language classifiers, and automatic text generation schemas built using OpenAI endpoints.",
    tags: ["Gemini APIs", "OpenAI Platforms", "Prompt Engineering"],
    imageSrc: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1200",
    projectUrl: "#",
    githubUrl: "https://github.com",
    stats: [
      { label: "Model Basis", value: "Raw AI APIs" },
      { label: "Action Mapping", value: "Prompt Pipelines" },
      { label: "State", value: "Laboratory Preview" }
    ],
    isFeatured: false
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: "Step 01",
    title: "Started Learning Coding",
    description: "Dived into fundamentals of syntax, building logic routines, and compiling initial client scripts.",
    iconName: "Terminal"
  },
  {
    year: "Step 02",
    title: "Building Websites",
    description: "Created responsive interactive websites with optimized user flow, modern visual balance, and clean styles.",
    iconName: "Globe"
  },
  {
    year: "Step 03",
    title: "Mastering AI Platforms",
    description: "Discarded standard course structures to master OpenAI model structures, prompt structures, and smart actions directly through raw code experiments.",
    iconName: "Zap"
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "Phone",
    url: "tel:7010200933",
    iconName: "Phone",
    label: "7010200933"
  },
  {
    platform: "Email",
    url: "mailto:i61054956@gmail.com",
    iconName: "Mail",
    label: "i61054956@gmail.com"
  },
  {
    platform: "GitHub",
    url: "https://github.com",
    iconName: "Github",
    label: "github.com/irfan"
  },
  {
    platform: "Instagram",
    url: "https://instagram.com",
    iconName: "Instagram",
    label: "instagram.com/irfan"
  }
];
